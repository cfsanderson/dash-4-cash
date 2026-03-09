import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { LoginForm } from "@/components/login-form";
import { prisma } from "@/lib/prisma";

export default async function LoginPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, email: true },
  });

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-6 py-12">
        <header className="rounded-lg border border-slate-800 bg-slate-900 p-6">
          <h1 className="text-3xl font-semibold text-lime-200">Log In</h1>
          <p className="mt-2 text-slate-300">
            Local demo login for portfolio mode. Pick a seeded user to continue.
          </p>
        </header>
        <section className="rounded-lg border border-slate-800 bg-slate-900 p-6">
          <LoginForm users={users} />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
