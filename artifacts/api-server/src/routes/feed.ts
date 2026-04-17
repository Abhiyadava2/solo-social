import { Router, type IRouter } from "express";
import { db, notesTable, usersTable } from "@workspace/db";
import { eq, desc, count, sum, and } from "drizzle-orm";
import { GetPublicFeedQueryParams } from "@workspace/api-zod";

const router: IRouter = Router();

function parseId(param: string | string[]): number {
  const raw = Array.isArray(param) ? param[0] : param;
  return parseInt(raw, 10);
}

router.get("/feed", async (req, res): Promise<void> => {
  const qp = GetPublicFeedQueryParams.safeParse(req.query);
  const page = qp.success && qp.data.page ? qp.data.page : 1;
  const limit = qp.success && qp.data.limit ? Math.min(qp.data.limit, 50) : 20;
  const offset = (page - 1) * limit;

  const allPublicNotes = await db
    .select({
      id: notesTable.id,
      userId: notesTable.userId,
      title: notesTable.title,
      content: notesTable.content,
      status: notesTable.status,
      colorIndex: notesTable.colorIndex,
      viewCount: notesTable.viewCount,
      createdAt: notesTable.createdAt,
      updatedAt: notesTable.updatedAt,
      authorName: usersTable.displayName,
      authorEmail: usersTable.email,
    })
    .from(notesTable)
    .innerJoin(usersTable, eq(notesTable.userId, usersTable.id))
    .where(eq(notesTable.status, "public"))
    .orderBy(desc(notesTable.createdAt));

  const total = allPublicNotes.length;
  const paginated = allPublicNotes.slice(offset, offset + limit);

  res.json({
    notes: paginated.map(n => ({
      id: n.id,
      userId: n.userId,
      title: n.title,
      content: n.content,
      status: n.status,
      colorIndex: n.colorIndex,
      viewCount: n.viewCount,
      authorName: n.authorName ?? n.authorEmail,
      createdAt: n.createdAt.toISOString(),
      updatedAt: n.updatedAt.toISOString(),
    })),
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
});

router.get("/feed/stats", async (_req, res): Promise<void> => {
  const [notesResult] = await db
    .select({ total: count() })
    .from(notesTable)
    .where(eq(notesTable.status, "public"));

  const [viewsResult] = await db
    .select({ total: sum(notesTable.viewCount) })
    .from(notesTable)
    .where(eq(notesTable.status, "public"));

  const authorRows = await db
    .selectDistinct({ userId: notesTable.userId })
    .from(notesTable)
    .where(eq(notesTable.status, "public"));

  res.json({
    totalNotes: notesResult?.total ?? 0,
    totalAuthors: authorRows.length,
    totalViews: Number(viewsResult?.total ?? 0),
  });
});

router.get("/users/:id/notes", async (req, res): Promise<void> => {
  const id = parseId(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid user ID" });
    return;
  }

  const notes = await db
    .select({
      id: notesTable.id,
      userId: notesTable.userId,
      title: notesTable.title,
      content: notesTable.content,
      status: notesTable.status,
      colorIndex: notesTable.colorIndex,
      viewCount: notesTable.viewCount,
      createdAt: notesTable.createdAt,
      updatedAt: notesTable.updatedAt,
      authorName: usersTable.displayName,
      authorEmail: usersTable.email,
    })
    .from(notesTable)
    .innerJoin(usersTable, eq(notesTable.userId, usersTable.id))
    .where(and(eq(notesTable.userId, id), eq(notesTable.status, "public")))
    .orderBy(desc(notesTable.createdAt));

  res.json(notes.map(n => ({
    id: n.id,
    userId: n.userId,
    title: n.title,
    content: n.content,
    status: n.status,
    colorIndex: n.colorIndex,
    viewCount: n.viewCount,
    authorName: n.authorName ?? n.authorEmail,
    createdAt: n.createdAt.toISOString(),
    updatedAt: n.updatedAt.toISOString(),
  })));
});

export default router;
