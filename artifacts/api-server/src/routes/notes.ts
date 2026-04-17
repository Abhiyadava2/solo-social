import { Router, type IRouter } from "express";
import { db, notesTable, usersTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  CreateNoteBody,
  UpdateNoteBody,
  ListNotesQueryParams,
  GetNoteParams,
  UpdateNoteParams,
  DeleteNoteParams,
  RecordNoteViewParams,
} from "@workspace/api-zod";
import { requireAuth } from "../lib/auth";

const router: IRouter = Router();

function parseId(param: string | string[]): number {
  const raw = Array.isArray(param) ? param[0] : param;
  return parseInt(raw, 10);
}

function noteToJson(note: typeof notesTable.$inferSelect, authorName?: string | null) {
  return {
    id: note.id,
    userId: note.userId,
    title: note.title,
    content: note.content,
    status: note.status,
    colorIndex: note.colorIndex,
    viewCount: note.viewCount,
    authorName: authorName ?? null,
    createdAt: note.createdAt.toISOString(),
    updatedAt: note.updatedAt.toISOString(),
  };
}

router.get("/notes", requireAuth, async (req, res): Promise<void> => {
  const qp = ListNotesQueryParams.safeParse(req.query);
  const status = qp.success ? qp.data.status : "all";
  const user = req.user!;

  let query = db.select().from(notesTable).where(eq(notesTable.userId, user.id));

  const allNotes = await db
    .select()
    .from(notesTable)
    .where(eq(notesTable.userId, user.id));

  const filtered = status === "all" ? allNotes : allNotes.filter(n => n.status === status);
  const sorted = filtered.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

  res.json(sorted.map(n => noteToJson(n, user.displayName ?? user.email)));
});

router.post("/notes", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateNoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const user = req.user!;
  const colorIndex = parsed.data.colorIndex ?? Math.floor(Math.random() * 10);

  const [note] = await db.insert(notesTable).values({
    userId: user.id,
    title: parsed.data.title,
    content: parsed.data.content,
    status: parsed.data.status ?? "draft",
    colorIndex,
  }).returning();

  res.status(201).json(noteToJson(note, user.displayName ?? user.email));
});

router.get("/notes/:id", requireAuth, async (req, res): Promise<void> => {
  const id = parseId(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid note ID" });
    return;
  }

  const user = req.user!;
  const [note] = await db.select().from(notesTable).where(
    and(eq(notesTable.id, id), eq(notesTable.userId, user.id))
  );

  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }

  res.json(noteToJson(note, user.displayName ?? user.email));
});

router.put("/notes/:id", requireAuth, async (req, res): Promise<void> => {
  const id = parseId(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid note ID" });
    return;
  }

  const parsed = UpdateNoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const user = req.user!;
  const [existing] = await db.select().from(notesTable).where(
    and(eq(notesTable.id, id), eq(notesTable.userId, user.id))
  );

  if (!existing) {
    res.status(404).json({ error: "Note not found" });
    return;
  }

  const updates: Partial<typeof notesTable.$inferInsert> = {};
  if (parsed.data.title !== undefined) updates.title = parsed.data.title;
  if (parsed.data.content !== undefined) updates.content = parsed.data.content;
  if (parsed.data.status !== undefined) updates.status = parsed.data.status;
  if (parsed.data.colorIndex !== undefined) updates.colorIndex = parsed.data.colorIndex;

  const [updated] = await db
    .update(notesTable)
    .set(updates)
    .where(and(eq(notesTable.id, id), eq(notesTable.userId, user.id)))
    .returning();

  res.json(noteToJson(updated, user.displayName ?? user.email));
});

router.delete("/notes/:id", requireAuth, async (req, res): Promise<void> => {
  const id = parseId(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid note ID" });
    return;
  }

  const user = req.user!;
  const [deleted] = await db
    .delete(notesTable)
    .where(and(eq(notesTable.id, id), eq(notesTable.userId, user.id)))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Note not found" });
    return;
  }

  res.json({ message: "Note deleted" });
});

router.post("/notes/:id/view", async (req, res): Promise<void> => {
  const id = parseId(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid note ID" });
    return;
  }

  const [note] = await db.select().from(notesTable).where(
    and(eq(notesTable.id, id), eq(notesTable.status, "public"))
  );

  if (!note) {
    res.json({ message: "Note not found or not public" });
    return;
  }

  await db
    .update(notesTable)
    .set({ viewCount: note.viewCount + 1 })
    .where(eq(notesTable.id, id));

  res.json({ message: "View recorded" });
});

export default router;
