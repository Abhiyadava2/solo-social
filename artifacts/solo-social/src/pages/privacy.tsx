export default function PrivacyPage() {
  const lastUpdated = "April 25, 2026";

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-foreground mb-2">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
      </div>

      <div className="prose prose-sm max-w-none text-foreground/90 space-y-8 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">1. Who we are</h2>
          <p>
            Solo Social ("we", "us", "the app") is a personal expression platform.
            You write notes for yourself or share them publicly. We do not run ads,
            sell data, or include third-party trackers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">2. Information we collect</h2>
          <p className="mb-2">When you create an account, we collect:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Your email address</li>
            <li>An optional display name</li>
            <li>A securely hashed version of your password (we never store the password itself)</li>
          </ul>
          <p className="mt-3 mb-2">When you use the app, we store:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>The notes you create (title, content, color, public/draft status)</li>
            <li>A view counter that increments when notes appear in the public feed</li>
            <li>Session tokens used to keep you logged in</li>
            <li>Basic server logs (request paths, status codes, timestamps) for debugging</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">3. What we do not collect</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>We do not use analytics or advertising trackers</li>
            <li>We do not sell or share your data with third parties</li>
            <li>We do not collect your contacts, location, or device identifiers</li>
            <li>We do not profile your behaviour for advertising</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">4. How we use your information</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>To create and maintain your account</li>
            <li>To display your notes back to you</li>
            <li>To show notes you mark as "Public" in the public feed</li>
            <li>To send password reset tokens when requested</li>
            <li>To keep the service running and fix problems</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">5. Public vs. private notes</h2>
          <p>
            Notes marked as <strong>Draft</strong> are visible only to you. Notes
            marked as <strong>Public</strong> appear in the global feed and can be
            viewed by anyone, including people without an account. The author's
            display name (or email if no name was set) is shown alongside public
            notes. You can change a note's visibility or delete it at any time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">6. Data storage and security</h2>
          <p>
            Your data is stored in an encrypted PostgreSQL database hosted on
            Replit infrastructure. Passwords are hashed using bcrypt before being
            stored. Session tokens are random and expire after 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">7. Your rights</h2>
          <p className="mb-2">You can, at any time:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Edit or delete any of your notes from your dashboard</li>
            <li>Change your display name or password from the settings page</li>
            <li>
              Permanently delete your account from the settings page. This removes
              your profile, all your notes, and all your sessions immediately and
              cannot be undone.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">8. Children</h2>
          <p>
            Solo Social is not intended for children under 13. If you believe a
            child has created an account, please contact us so we can remove it.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">9. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. Significant changes will
            be reflected by updating the "Last updated" date at the top of this
            page.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-3">10. Contact</h2>
          <p>
            If you have any questions about this policy or your data, contact the
            account email associated with this app.
          </p>
        </section>
      </div>
    </div>
  );
}
