import { Eye, Globe, Lock, X } from "lucide-react";
import { getPastelColor } from "@/lib/pastel-colors";

interface NoteModalProps {
  note: {
    id: number;
    title: string;
    content: string;
    status: string;
    colorIndex: number;
    viewCount: number;
    authorName?: string | null;
    createdAt: string;
  } | null;
  onClose: () => void;
}

export function NoteModal({ note, onClose }: NoteModalProps) {
  if (!note) return null;

  const colors = getPastelColor(note.colorIndex);
  const date = new Date(note.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        style={{ backgroundColor: colors.bg }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 p-6 pb-4">
          <h2
            className="text-xl font-bold leading-snug flex-1"
            style={{ color: colors.text }}
          >
            {note.title}
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ backgroundColor: "rgba(0,0,0,0.08)", color: colors.text }}
            >
              {note.status === "public" ? (
                <Globe className="w-3 h-3" />
              ) : (
                <Lock className="w-3 h-3" />
              )}
              {note.status === "public" ? "Public" : "Draft"}
            </span>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full flex items-center justify-center transition-colors hover:bg-black/10"
              style={{ color: colors.text }}
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-2">
          <p
            className="text-sm leading-relaxed whitespace-pre-wrap"
            style={{ color: colors.text, opacity: 0.85 }}
          >
            {note.content || <span className="italic opacity-50">Empty note</span>}
          </p>
        </div>

        <div
          className="flex items-center gap-4 px-6 py-4 mt-2 text-xs border-t"
          style={{
            color: colors.text,
            opacity: 0.6,
            borderColor: "rgba(0,0,0,0.08)",
          }}
        >
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            {note.viewCount.toLocaleString()} views
          </span>
          {note.authorName && <span>{note.authorName}</span>}
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
}
