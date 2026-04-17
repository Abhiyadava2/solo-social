import { useState } from "react";
import { useLocation } from "wouter";
import {
  useListNotes,
  getListNotesQueryKey,
  useCreateNote,
  useUpdateNote,
  useDeleteNote,
  getGetDashboardStatsQueryKey,
  useGetDashboardStats,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { NoteCard } from "@/components/NoteCard";
import { NoteModal } from "@/components/NoteModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, FileText, Globe, Lock, Eye } from "lucide-react";
import { randomColorIndex } from "@/lib/pastel-colors";
import { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function DashboardPage() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [showNewNote, setShowNewNote] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [selectedNote, setSelectedNote] = useState<{
    id: number; title: string; content: string; status: string;
    colorIndex: number; viewCount: number; authorName?: string | null; createdAt: string;
  } | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newStatus, setNewStatus] = useState<"public" | "draft">("draft");

  const { data: notes, isLoading: notesLoading } = useListNotes(
    { status: "all" },
    { query: { queryKey: getListNotesQueryKey({ status: "all" }) } }
  );

  const { data: stats } = useGetDashboardStats({
    query: { queryKey: getGetDashboardStatsQueryKey() }
  });

  const createNote = useCreateNote();
  const updateNote = useUpdateNote();
  const deleteNote = useDeleteNote();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [authLoading, isAuthenticated, setLocation]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground text-sm">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const handleCreate = async () => {
    if (!newTitle.trim()) {
      toast({ title: "Title required", description: "Please enter a title for your note.", variant: "destructive" });
      return;
    }
    try {
      await createNote.mutateAsync({
        data: {
          title: newTitle.trim(),
          content: newContent,
          status: newStatus,
          colorIndex: randomColorIndex(),
        }
      });
      queryClient.invalidateQueries({ queryKey: getListNotesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetDashboardStatsQueryKey() });
      setShowNewNote(false);
      setNewTitle("");
      setNewContent("");
      setNewStatus("draft");
      toast({ title: "Note created", description: `"${newTitle}" has been saved.` });
    } catch {
      toast({ title: "Error", description: "Could not create note.", variant: "destructive" });
    }
  };

  const handleToggleStatus = async (id: number, newStatus: string) => {
    try {
      await updateNote.mutateAsync({ id, data: { status: newStatus as "public" | "draft" } });
      queryClient.invalidateQueries({ queryKey: getListNotesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetDashboardStatsQueryKey() });
    } catch {
      toast({ title: "Error", description: "Could not update note.", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteNote.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListNotesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetDashboardStatsQueryKey() });
      setDeleteId(null);
      toast({ title: "Note deleted" });
    } catch {
      toast({ title: "Error", description: "Could not delete note.", variant: "destructive" });
    }
  };

  return (
    <>
    <NoteModal note={selectedNote} onClose={() => setSelectedNote(null)} />
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Notes</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {user?.displayName ?? user?.email}
          </p>
        </div>
        <Button onClick={() => setShowNewNote(true)} data-testid="button-new-note">
          <PlusCircle className="w-4 h-4 mr-2" />
          New Note
        </Button>
      </div>

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
              <FileText className="w-3.5 h-3.5" />
              Total
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="stat-total-notes">
              {stats.totalNotes}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
              <Globe className="w-3.5 h-3.5" />
              Public
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="stat-public-notes">
              {stats.publicNotes}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
              <Lock className="w-3.5 h-3.5" />
              Drafts
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="stat-draft-notes">
              {stats.draftNotes}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
              <Eye className="w-3.5 h-3.5" />
              Views
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="stat-total-views">
              {stats.totalViews}
            </div>
          </div>
        </div>
      )}

      {notesLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="rounded-2xl bg-muted animate-pulse h-48" />
          ))}
        </div>
      ) : notes && notes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              status={note.status}
              colorIndex={note.colorIndex}
              viewCount={note.viewCount}
              createdAt={note.createdAt}
              showActions
              onClick={() => setSelectedNote(note)}
              onEdit={(id) => setLocation(`/note/${id}/edit`)}
              onDelete={(id) => setDeleteId(id)}
              onToggleStatus={handleToggleStatus}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-muted-foreground">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="font-medium text-foreground mb-1">No notes yet</p>
          <p className="text-sm mb-4">Create your first note to get started.</p>
          <Button onClick={() => setShowNewNote(true)} variant="outline" data-testid="button-create-first-note">
            Create a note
          </Button>
        </div>
      )}

      <Dialog open={showNewNote} onOpenChange={setShowNewNote}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>New Note</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="note-title">Title</Label>
              <Input
                id="note-title"
                placeholder="Your note title..."
                data-testid="input-note-title"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="note-content">Content</Label>
              <Textarea
                id="note-content"
                placeholder="Write your note here..."
                data-testid="input-note-content"
                rows={6}
                value={newContent}
                onChange={e => setNewContent(e.target.value)}
                className="resize-none"
              />
            </div>
            <div className="flex items-center gap-3">
              <Label>Visibility</Label>
              <div className="flex gap-2">
                <button
                  type="button"
                  data-testid="button-status-draft"
                  onClick={() => setNewStatus("draft")}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    newStatus === "draft"
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  Draft
                </button>
                <button
                  type="button"
                  data-testid="button-status-public"
                  onClick={() => setNewStatus("public")}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    newStatus === "public"
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  Public
                </button>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNewNote(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={createNote.isPending} data-testid="button-save-note">
              {createNote.isPending ? "Saving..." : "Save note"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete note?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this note. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              data-testid="button-confirm-delete"
              onClick={() => deleteId !== null && handleDelete(deleteId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
    </>
  );
}
