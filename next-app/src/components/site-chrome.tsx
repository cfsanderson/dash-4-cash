import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const links = [
  { href: "/#whatisD4C", label: "What Is" },
  { href: "/#donate", label: "Donate" },
  { href: "/#dash", label: "Dash" },
  { href: "/#track", label: "Track" },
  { href: "/#ready", label: "Get Started" },
  { href: "/profile", label: "My Profile" },
  { href: "/mygroups", label: "My Groups" },
];

export async function SiteHeader() {
  const session = await getServerSession(authOptions);

  return (
    <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-end gap-3">
          <Link href="/" className="text-2xl font-semibold uppercase tracking-wider text-lime-200">
            Dash 4 Cash
          </Link>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-slate-400 sm:inline">Run. Compete. Give.</span>
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-wider text-slate-300 md:text-sm">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-lime-200">
              {link.label}
            </Link>
          ))}
          {session?.user ? (
            <Link href="/api/auth/signout" className="transition hover:text-rose-300">
              Log Out
            </Link>
          ) : (
            <Link href="/login" className="transition hover:text-lime-200">
              Log In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-10 text-sm text-slate-300 sm:grid-cols-3">
        <div>
          <h3 className="text-base font-semibold uppercase tracking-wider text-white">Dash 4 Cash</h3>
          <p className="mt-2">Run with purpose. Support causes that matter.</p>
          <p className="mt-2 text-xs text-slate-400">&copy; 2026 Caleb Frost Sanderson</p>
        </div>
        <div>
          <h3 className="text-base font-semibold uppercase tracking-wider text-white">Menu</h3>
          <ul className="mt-2 space-y-1">
            <li>
              <Link href="/profile" className="hover:text-white">
                My Profile
              </Link>
            </li>
            <li>
              <Link href="/mygroups" className="hover:text-white">
                My Groups
              </Link>
            </li>
            <li>
              <Link href="/help" className="hover:text-white">
                Help
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-base font-semibold uppercase tracking-wider text-white">Status</h3>
          <p className="mt-2">Portfolio build: local-first rebuild in progress.</p>
        </div>
      </div>
    </footer>
  );
}
