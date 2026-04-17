import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useDeleteAccount } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { clearToken } from "@/lib/token";
import { useQueryClient } from "@tanstack/react-query";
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

export default function SettingsPage() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const deleteAccount = useDeleteAccount();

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

  const handleDeleteAccount = async () => {
    try {
      await deleteAccount.mutateAsync({});
      clearToken();
      queryClient.clear();
      toast({ title: "Account deleted", description: "Your account and all data have been permanently removed." });
      setLocation("/");
    } catch {
      toast({ title: "Error", description: "Could not delete account.", variant: "destructive" });
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-foreground mb-8">Settings</h1>

      <div className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-semibold text-foreground mb-4">Account</h2>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-muted-foreground">Email</span>
              <p className="text-foreground font-medium mt-0.5" data-testid="text-email">
                {user?.email}
              </p>
            </div>
            {user?.displayName && (
              <div>
                <span className="text-muted-foreground">Display name</span>
                <p className="text-foreground font-medium mt-0.5" data-testid="text-display-name">
                  {user.displayName}
                </p>
              </div>
            )}
            <div>
              <span className="text-muted-foreground">Member since</span>
              <p className="text-foreground font-medium mt-0.5">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                }) : "—"}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5">
          <h2 className="font-semibold text-foreground mb-2">Danger Zone</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Permanently delete your account and all your notes. This cannot be undone.
          </p>
          <Button
            variant="destructive"
            onClick={() => setShowDeleteDialog(true)}
            data-testid="button-delete-account"
          >
            Delete account
          </Button>
        </div>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete account permanently?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete your account, all your notes, and all associated data.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              data-testid="button-confirm-delete-account"
              onClick={handleDeleteAccount}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteAccount.isPending ? "Deleting..." : "Yes, delete my account"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
