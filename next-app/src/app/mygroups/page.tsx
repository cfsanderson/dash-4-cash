import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ActionButton } from "@/components/legacy/action-button";
import { createGroupAction, deleteGroupAction, leaveGroupAction } from "@/app/mygroups/actions";
import { getActingUser } from "@/lib/current-user";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getGroupsPageData() {
  try {
    const acting = await getActingUser();
    if (!acting) {
      return null;
    }

    const user = await prisma.user.findUnique({
      where: { id: acting.id },
      include: {
        memberships: {
          include: {
            group: {
              include: {
                memberships: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      return null;
    }

    return {
      userName: user.name,
      groups: user.memberships.map((membership) => ({
        ...membership.group,
        myRole: membership.role,
      })),
    };
  } catch {
    return null;
  }
}

export default async function MyGroupsPage() {
  const data = await getGroupsPageData();

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-6 py-10">
        <header className="rounded-lg border border-slate-800 bg-gradient-to-r from-slate-900 to-slate-800 p-6">
          <h1 className="text-4xl font-semibold uppercase tracking-wide text-emerald-300">My Groups</h1>
          <p className="mt-2 text-slate-300">Create and manage group challenges, then invite friends to join your dash.</p>
        </header>

        {!data ? (
          <section className="rounded-lg border border-amber-500/40 bg-amber-950/20 p-6 text-amber-200">
            No seeded user found. Run <code>npm run db:seed</code> to load demo groups.
          </section>
        ) : (
          <>
            <section className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-xl font-semibold text-white">Welcome back, {data.userName}</h2>
              <p className="mt-2 text-slate-300">This page mirrors your legacy groups hub and links into each group dashboard.</p>
              <form action={createGroupAction} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  placeholder="New group name"
                  className="h-11 rounded-md border border-slate-700 bg-slate-950 px-3 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                />
                <ActionButton label="Create Group" icon="+" variant="mint" submit />
              </form>
            </section>
            <section className="grid gap-4 md:grid-cols-2">
              {data.groups.map((group) => (
                <article
                  key={group.id}
                  className="rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.8)]"
                >
                  <h3 className="text-2xl font-semibold text-rose-300">{group.name}</h3>
                  <p className="mt-2 text-slate-300">{group.memberships.length} member(s)</p>
                  <div className="mt-4 flex gap-3">
                    <Link
                      href={`/mygroups/${group.id}`}
                      className="rounded-md bg-lime-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-lime-200"
                    >
                      View Group
                    </Link>
                    <ActionButton label="Add Members" icon="+" variant="slime" />
                    {group.myRole === "OWNER" ? (
                      <form action={deleteGroupAction}>
                        <input type="hidden" name="groupId" value={group.id} />
                        <ActionButton label="Delete Group" icon="×" variant="salmon" submit />
                      </form>
                    ) : (
                      <form action={leaveGroupAction}>
                        <input type="hidden" name="groupId" value={group.id} />
                        <ActionButton label="Leave Group" icon="↩" variant="salmon" submit />
                      </form>
                    )}
                  </div>
                </article>
              ))}
            </section>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
