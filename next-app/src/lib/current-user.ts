import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function getActingUser() {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email?.toLowerCase();
  if (email) {
    const fromSession = await prisma.user.findUnique({ where: { email } });
    if (fromSession) {
      return fromSession;
    }
  }

  // Portfolio/local fallback until auth is fully enforced.
  return prisma.user.findFirst({ orderBy: { createdAt: "asc" } });
}
