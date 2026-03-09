import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 px-6 py-10">
        <h1 className="text-4xl font-semibold text-lime-200">About</h1>
        <p className="text-slate-300">
          Dash 4 Cash combines social accountability, running goals, and charitable impact. This modern rebuild keeps
          the original idea while upgrading the architecture for long-term iteration.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
