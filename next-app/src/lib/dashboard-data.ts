import { prisma } from "@/lib/prisma";
import { getActingUser } from "@/lib/current-user";

export type LegacyLikeDashboard = {
  ready: boolean;
  userName: string;
  userId: string;
  users: number;
  groups: number;
  activeDashes: number;
  pledgedCents: number;
};

export async function getLegacyLikeDashboard(): Promise<LegacyLikeDashboard> {
  try {
    const [primaryUser, users, groups, activeDashes, pledges] = await Promise.all([
      getActingUser(),
      prisma.user.count(),
      prisma.group.count(),
      prisma.dash.count({ where: { status: "ACTIVE" } }),
      prisma.pledge.aggregate({ _sum: { amountCents: true } }),
    ]);

    return {
      ready: true,
      userName: primaryUser?.name ?? "Runner",
      userId: primaryUser?.id ?? "",
      users,
      groups,
      activeDashes,
      pledgedCents: pledges._sum.amountCents ?? 0,
    };
  } catch {
    return {
      ready: false,
      userName: "Runner",
      userId: "",
      users: 0,
      groups: 0,
      activeDashes: 0,
      pledgedCents: 0,
    };
  }
}
