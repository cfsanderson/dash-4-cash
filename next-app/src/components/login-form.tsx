"use client";

import { signIn } from "next-auth/react";

type LoginUser = {
  id: string;
  name: string;
  email: string;
};

export function LoginForm({ users }: { users: LoginUser[] }) {
  return (
    <div className="space-y-3">
      {users.map((user) => (
        <button
          key={user.id}
          type="button"
          onClick={() => signIn("credentials", { email: user.email, callbackUrl: "/profile" })}
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-left text-slate-100 transition hover:border-lime-300 hover:bg-slate-800"
        >
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-slate-400">{user.email}</p>
        </button>
      ))}
    </div>
  );
}
