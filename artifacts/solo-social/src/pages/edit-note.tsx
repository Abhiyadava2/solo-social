import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import {
  useGetNote,
  getGetNoteQueryKey,
  useUpdateNote,
  getListNotesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";

export default function EditNotePage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const noteId = parseInt(params.id ?? "0", 10);

  const { data: note, isLoading: noteLoading } = useGetNote(
    noteId,
    { query: { enabled: !!noteId && isAuthenticated, queryKey: getGetNoteQueryKey(noteId) } }
  );

  const updateNote = useUpdateNote();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"public" | "draft">("draft");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setStatus(note.status as "public" | "draft");
    }
  }, [note]);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [authLoading, isAuthenticated, setLocation]);

  if (authLoading || noteLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground text-sm">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  if (!note) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <p className="text-muted-foreground">Note not found.</p>
        <Button variant="ghost" onClick={() => setLocation("/dashboard")} className="mt-4">
          Back to dashboard
        </Button>
      </div>
    );
  }

  const handleSave = async () => {
    if (!title.trim()) {
      toast({ title: "Title required", variant: "destructive" });
      return;
    }
    try {
      await updateNote.mutateAsync({ id: noteId, data: { title: title.trim(), content, status } });
      queryClient.invalidateQueries({ queryKey: getGetNoteQueryKey(noteId) });
      queryClient.invalidateQueries({ queryKey: getListNotesQueryKey() });
      toast({ title: "Note saved" });
      setLocation("/dashboard");
    } catch {
      toast({ title: "Error", description: "Could not save note.", variant: "destructive" });
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation("/dashboard")}
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-xl font-semibold text-foreground">Edit Note</h1>
      </div>

      <div className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            data-testid="input-edit-title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Note title..."
            className="text-lg font-medium"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="content">Content</Label>
          <Textarea
            id="content"
            data-testid="input-edit-content"
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Write your note here..."
            rows={12}
            className="resize-none leading-relaxed"
          />
        </div>

        <div className="flex items-center gap-3">
          <Label>Visibility</Label>
          <div className="flex gap-2">
            <button
              type="button"
              data-testid="button-edit-status-draft"
              onClick={() => setStatus("draft")}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                status === "draft"
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Draft
            </button>
            <button
              type="button"
              data-testid="button-edit-status-public"
              onClick={() => setStatus("public")}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                status === "public"
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Public
            </button>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button onClick={handleSave} disabled={updateNote.isPending} data-testid="button-save-edit">
            {updateNote.isPending ? "Saving..." : "Save changes"}
          </Button>
          <Button variant="outline" onClick={() => setLocation("/dashboard")} data-testid="button-cancel-edit">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
