import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useGetPublicFeed } from "@workspace/api-client-react";
import { NoteCard } from "@/components/NoteCard";
import { useAuth } from "@/hooks/use-auth";

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const { data: feed } = useGetPublicFeed({ limit: 6 });

  return (
    <div className="min-h-screen bg-background">
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6">
          A quiet place for personal expression
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-4">
          Write for yourself.<br />Share without noise.
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          Solo Social is a personal expression platform with zero social interaction.
          Write notes, choose who can see them, and enjoy a space free from likes, comments, and reposts.
        </p>
        <div className="flex items-center justify-center gap-3">
          {isAuthenticated ? (
            <Link href="/dashboard">
              <Button size="lg" data-testid="button-go-dashboard">Go to Dashboard</Button>
            </Link>
          ) : (
            <>
              <Link href="/signup">
                <Button size="lg" data-testid="button-hero-signup">Get started</Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" data-testid="button-hero-login">Log in</Button>
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-lg text-foreground">Recent from the feed</h2>
          <Link href="/feed">
            <Button variant="ghost" size="sm" data-testid="link-view-all-feed">View all</Button>
          </Link>
        </div>
        {feed && feed.notes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {feed.notes.slice(0, 6).map((note) => (
              <NoteCard
                key={note.id}
                id={note.id}
                title={note.title}
                content={note.content}
                status={note.status}
                colorIndex={note.colorIndex}
                viewCount={note.viewCount}
                authorName={note.authorName}
                createdAt={note.createdAt}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-sm">No public notes yet. Be the first to share.</p>
          </div>
        )}
      </section>

      <section className="border-t border-border py-16">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-foreground mb-2">No interactions</div>
            <p className="text-muted-foreground text-sm">No likes, no comments, no reposts. Just reading.</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground mb-2">Your pace</div>
            <p className="text-muted-foreground text-sm">Keep notes as drafts or make them public. You decide.</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground mb-2">View counts only</div>
            <p className="text-muted-foreground text-sm">See how many people read your notes. Nothing more.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Solo Social</div>
          <Link href="/privacy" className="hover:text-foreground transition-colors" data-testid="link-privacy">
            Privacy Policy
          </Link>
        </div>
      </footer>
    </div>
  );
}
