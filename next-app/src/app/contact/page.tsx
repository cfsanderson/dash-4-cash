import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 px-6 py-10">
        <h1 className="text-4xl font-semibold text-amber-200">Contact</h1>
        <p className="text-slate-300">
          Portfolio build in progress. Add your preferred contact links and social profiles here as you polish the app.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
