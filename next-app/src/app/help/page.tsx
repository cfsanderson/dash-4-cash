import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export default function HelpPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 px-6 py-10">
        <h1 className="text-4xl font-semibold text-rose-300">Help</h1>
        <p className="text-slate-300">Create a group, invite members, choose a dash type, and track progress on the leaderboard.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
