import { Eye, Globe, Lock, Pencil, Trash2 } from "lucide-react";
import { getPastelColor } from "@/lib/pastel-colors";
import { Button } from "@/components/ui/button";

interface NoteCardProps {
  id: number;
  title: string;
  content: string;
  status: string;
  colorIndex: number;
  viewCount: number;
  authorName?: string | null;
  createdAt: string;
  showActions?: boolean;
  onClick?: () => void;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
  onToggleStatus?: (id: number, newStatus: string) => void;
}

export function NoteCard({
  id,
  title,
  content,
  status,
  colorIndex,
  viewCount,
  authorName,
  createdAt,
  showActions = false,
  onClick,
  onEdit,
  onDelete,
  onToggleStatus,
}: NoteCardProps) {
  const colors = getPastelColor(colorIndex);
  const date = new Date(createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div
      data-testid={`note-card-${id}`}
      className="rounded-2xl p-5 flex flex-col gap-3 shadow-sm border border-black/5 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      <div
        className={onClick ? "cursor-pointer" : undefined}
        onClick={onClick}
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            data-testid={`note-title-${id}`}
            className="font-semibold text-base leading-tight flex-1"
            style={{ color: colors.text }}
          >
            {title}
          </h3>
          <span
            data-testid={`note-status-${id}`}
            className="flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full shrink-0"
            style={{
              backgroundColor: "rgba(0,0,0,0.08)",
              color: colors.text,
            }}
          >
            {status === "public" ? (
              <Globe className="w-3 h-3" />
            ) : (
              <Lock className="w-3 h-3" />
            )}
            {status === "public" ? "Public" : "Draft"}
          </span>
        </div>

        <p
          data-testid={`note-content-${id}`}
          className="text-sm leading-relaxed line-clamp-4 opacity-80"
          style={{ color: colors.text }}
        >
          {content || <span className="italic opacity-50">Empty note</span>}
        </p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-1">
        <div className="flex items-center gap-3 text-xs opacity-60" style={{ color: colors.text }}>
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            <span data-testid={`note-views-${id}`}>{viewCount.toLocaleString()}</span>
          </span>
          {authorName && <span>{authorName}</span>}
          <span>{date}</span>
        </div>

        {showActions && (
          <div className="flex items-center gap-1">
            <Button
              data-testid={`button-toggle-status-${id}`}
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg"
              style={{ color: colors.text }}
              onClick={() => onToggleStatus?.(id, status === "public" ? "draft" : "public")}
              title={status === "public" ? "Set to Draft" : "Make Public"}
            >
              {status === "public" ? <Lock className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
            </Button>
            <Button
              data-testid={`button-edit-${id}`}
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg"
              style={{ color: colors.text }}
              onClick={() => onEdit?.(id)}
              title="Edit note"
            >
              <Pencil className="w-3.5 h-3.5" />
            </Button>
            <Button
              data-testid={`button-delete-${id}`}
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg"
              style={{ color: colors.text }}
              onClick={() => onDelete?.(id)}
              title="Delete note"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
