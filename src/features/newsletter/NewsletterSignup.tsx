/**
 * Newsletter signup (planned feature, off by default).
 * Enable with `features.newsletter = true` in src/config/features.ts.
 *
 * To make it live, point `action` at your provider's form endpoint
 * (Buttondown, Mailchimp, a Google Form, or a Firebase function).
 */
export function NewsletterSignup({ action = "#" }: { action?: string }) {
  return (
    <form action={action} method="post" className="max-w-sm">
      <label htmlFor="newsletter-email" className="text-sm font-medium">
        Get event updates in your inbox
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="you@college.edu"
          className="min-w-0 flex-1 rounded-full bg-overlay/5 px-4 py-2 text-base text-ink ring-1 ring-line placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-google-blue"
        />
        <button type="submit" className="rounded-full bg-google-blue px-4 py-2 text-sm font-medium text-white hover:bg-[#3367d6]">
          Subscribe
        </button>
      </div>
    </form>
  );
}
