import { useState } from "react";
import {
  useGetPublicFeed,
  getGetPublicFeedQueryKey,
  useGetFeedStats,
  getGetFeedStatsQueryKey,
  useRecordNoteView,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { NoteCard } from "@/components/NoteCard";
import { NoteModal } from "@/components/NoteModal";
import { Button } from "@/components/ui/button";
import { Globe, Users, Eye } from "lucide-react";

type FeedNote = {
  id: number;
  title: string;
  content: string;
  status: string;
  colorIndex: number;
  viewCount: number;
  authorName?: string | null;
  createdAt: string;
};

export default function FeedPage() {
  const [page, setPage] = useState(1);
  const [selectedNote, setSelectedNote] = useState<FeedNote | null>(null);
  const recordView = useRecordNoteView();

  const { data: feed, isLoading } = useGetPublicFeed(
    { page, limit: 20 },
    { query: { queryKey: getGetPublicFeedQueryKey({ page, limit: 20 }) } }
  );

  const { data: stats } = useGetFeedStats({
    query: { queryKey: getGetFeedStatsQueryKey() }
  });

  const handleNoteVisible = (id: number) => {
    recordView.mutate({ id });
  };

  return (
    <>
    <NoteModal note={selectedNote} onClose={() => setSelectedNote(null)} />
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-1">Public Feed</h1>
        <p className="text-muted-foreground text-sm">
          Notes from everyone. Read only — no likes, no comments, no replies.
        </p>
      </div>

      {stats && (
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
              <Globe className="w-3.5 h-3.5" />
              Notes
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="feed-stat-notes">
              {stats.totalNotes}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
              <Users className="w-3.5 h-3.5" />
              Authors
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="feed-stat-authors">
              {stats.totalAuthors}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
              <Eye className="w-3.5 h-3.5" />
              Views
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="feed-stat-views">
              {stats.totalViews}
            </div>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="rounded-2xl bg-muted animate-pulse h-48" />
          ))}
        </div>
      ) : feed && feed.notes.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {feed.notes.map((note) => (
              <div key={note.id} onMouseEnter={() => handleNoteVisible(note.id)}>
                <NoteCard
                  id={note.id}
                  title={note.title}
                  content={note.content}
                  status={note.status}
                  colorIndex={note.colorIndex}
                  viewCount={note.viewCount}
                  authorName={note.authorName}
                  createdAt={note.createdAt}
                  onClick={() => setSelectedNote(note)}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 mt-8">
            {page > 1 && (
              <Button
                variant="outline"
                onClick={() => setPage(p => p - 1)}
                data-testid="button-prev-page"
              >
                Previous
              </Button>
            )}
            <span className="text-sm text-muted-foreground">
              Page {page} of {feed.totalPages}
            </span>
            {page < feed.totalPages && (
              <Button
                variant="outline"
                onClick={() => setPage(p => p + 1)}
                data-testid="button-next-page"
              >
                Next
              </Button>
            )}
          </div>
        </>
      ) : (
        <div className="text-center py-20 text-muted-foreground">
          <Globe className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="font-medium text-foreground mb-1">Nothing here yet</p>
          <p className="text-sm">Be the first to share a public note.</p>
        </div>
      )}
    </div>
    </>
  );
}
