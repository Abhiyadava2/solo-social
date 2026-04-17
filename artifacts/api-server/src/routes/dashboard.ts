import { Router, type IRouter } from "express";
import { db, notesTable } from "@workspace/db";
import { eq, count, sum } from "drizzle-orm";
import { and } from "drizzle-orm";
import { requireAuth } from "../lib/auth";

const router: IRouter = Router();

router.get("/dashboard/stats", requireAuth, async (req, res): Promise<void> => {
  const user = req.user!;

  const [totals] = await db
    .select({ total: count() })
    .from(notesTable)
    .where(eq(notesTable.userId, user.id));

  const [publicResult] = await db
    .select({ total: count() })
    .from(notesTable)
    .where(and(eq(notesTable.userId, user.id), eq(notesTable.status, "public")));

  const [draftResult] = await db
    .select({ total: count() })
    .from(notesTable)
    .where(and(eq(notesTable.userId, user.id), eq(notesTable.status, "draft")));

  const [viewsResult] = await db
    .select({ total: sum(notesTable.viewCount) })
    .from(notesTable)
    .where(eq(notesTable.userId, user.id));

  res.json({
    totalNotes: totals?.total ?? 0,
    publicNotes: publicResult?.total ?? 0,
    draftNotes: draftResult?.total ?? 0,
    totalViews: Number(viewsResult?.total ?? 0),
  });
});

export default router;
