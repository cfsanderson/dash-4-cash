"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

function readString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function createGroupAction(formData: FormData) {
  const name = readString(formData, "name");
  if (name.length < 2) {
    return;
  }

  const user = await prisma.user.findFirst({ orderBy: { createdAt: "asc" } });
  if (!user) {
    return;
  }

  const group = await prisma.group.create({
    data: {
      name,
      ownerId: user.id,
    },
  });

  await prisma.membership.create({
    data: {
      userId: user.id,
      groupId: group.id,
      role: "OWNER",
    },
  });

  revalidatePath("/mygroups");
}

export async function createInvitationAction(formData: FormData) {
  const groupId = readString(formData, "groupId");
  const invitedEmail = readString(formData, "invitedEmail");
  const invitedName = readString(formData, "invitedName");
  const message = readString(formData, "message");

  if (!groupId || !invitedEmail || !invitedName) {
    return;
  }

  const inviter = await prisma.user.findFirst({ orderBy: { createdAt: "asc" } });

  await prisma.invitation.create({
    data: {
      groupId,
      invitedEmail,
      invitedName,
      message: message || null,
      token: randomUUID(),
      inviterId: inviter?.id,
    },
  });

  revalidatePath(`/mygroups/${groupId}`);
}

export async function deleteGroupAction(formData: FormData) {
  const groupId = readString(formData, "groupId");
  if (!groupId) {
    return;
  }

  const actingUser = await prisma.user.findFirst({ orderBy: { createdAt: "asc" } });
  if (!actingUser) {
    return;
  }

  const group = await prisma.group.findUnique({
    where: { id: groupId },
    select: { ownerId: true },
  });

  if (!group || group.ownerId !== actingUser.id) {
    return;
  }

  await prisma.group.delete({ where: { id: groupId } });
  revalidatePath("/mygroups");
}

export async function leaveGroupAction(formData: FormData) {
  const groupId = readString(formData, "groupId");
  if (!groupId) {
    return;
  }

  const actingUser = await prisma.user.findFirst({ orderBy: { createdAt: "asc" } });
  if (!actingUser) {
    return;
  }

  const membership = await prisma.membership.findUnique({
    where: { userId_groupId: { userId: actingUser.id, groupId } },
  });

  if (!membership) {
    return;
  }

  if (membership.role === "OWNER") {
    return;
  }

  await prisma.membership.delete({
    where: { userId_groupId: { userId: actingUser.id, groupId } },
  });

  revalidatePath("/mygroups");
  revalidatePath(`/mygroups/${groupId}`);
}

export async function createDashAction(formData: FormData) {
  const groupId = readString(formData, "groupId");
  const title = readString(formData, "title");
  const kind = readString(formData, "kind");
  const metric = readString(formData, "metric");
  const startsAtRaw = readString(formData, "startsAt");
  const endsAtRaw = readString(formData, "endsAt");
  const raceName = readString(formData, "raceName");

  if (!groupId || title.length < 2 || !startsAtRaw || !endsAtRaw) {
    return;
  }

  if (!["PERIOD", "RACE"].includes(kind) || !["MILES", "MINUTES"].includes(metric)) {
    return;
  }

  const startsAt = new Date(startsAtRaw);
  const endsAt = new Date(endsAtRaw);
  if (Number.isNaN(startsAt.getTime()) || Number.isNaN(endsAt.getTime()) || startsAt >= endsAt) {
    return;
  }

  const actingUser = await prisma.user.findFirst({ orderBy: { createdAt: "asc" } });
  if (!actingUser) {
    return;
  }

  const membership = await prisma.membership.findUnique({
    where: { userId_groupId: { userId: actingUser.id, groupId } },
  });
  if (!membership || membership.role !== "OWNER") {
    return;
  }

  await prisma.dash.create({
    data: {
      groupId,
      createdById: actingUser.id,
      title,
      kind: kind as "PERIOD" | "RACE",
      metric: metric as "MILES" | "MINUTES",
      status: "ACTIVE",
      startsAt,
      endsAt,
      raceName: raceName || null,
    },
  });

  revalidatePath(`/mygroups/${groupId}`);
}

export async function finalizeDashAction(formData: FormData) {
  const dashId = readString(formData, "dashId");
  if (!dashId) {
    return;
  }

  const actingUser = await prisma.user.findFirst({ orderBy: { createdAt: "asc" } });
  if (!actingUser) {
    return;
  }

  const dash = await prisma.dash.findUnique({
    where: { id: dashId },
    include: {
      group: {
        include: {
          memberships: true,
        },
      },
    },
  });

  if (!dash) {
    return;
  }

  const ownerMembership = dash.group.memberships.find((membership) => membership.userId === actingUser.id);
  if (!ownerMembership || ownerMembership.role !== "OWNER") {
    return;
  }

  if (dash.status !== "ACTIVE") {
    return;
  }

  const memberIds = dash.group.memberships.map((membership) => membership.userId);
  if (memberIds.length === 0) {
    return;
  }

  const snapshots = await prisma.activitySnapshot.findMany({
    where: {
      dashId: dash.id,
      userId: { in: memberIds },
    },
  });

  const scoreMap = new Map<string, number>();
  const joinedAtMap = new Map<string, Date>();
  for (const memberId of memberIds) {
    scoreMap.set(memberId, 0);
  }
  for (const membership of dash.group.memberships) {
    joinedAtMap.set(membership.userId, membership.joinedAt);
  }

  for (const snapshot of snapshots) {
    const previous = scoreMap.get(snapshot.userId) ?? 0;
    const next =
      dash.metric === "MILES" ? previous + Number(snapshot.miles) : previous + Number(snapshot.movingMinutes);
    scoreMap.set(snapshot.userId, next);
  }

  const sorted = Array.from(scoreMap.entries()).sort((a, b) => {
    if (b[1] !== a[1]) {
      return b[1] - a[1];
    }
    const aJoinedAt = joinedAtMap.get(a[0])?.getTime() ?? Number.MAX_SAFE_INTEGER;
    const bJoinedAt = joinedAtMap.get(b[0])?.getTime() ?? Number.MAX_SAFE_INTEGER;
    if (aJoinedAt !== bJoinedAt) {
      return aJoinedAt - bJoinedAt;
    }
    return a[0].localeCompare(b[0]);
  });
  const winnerUserId = sorted[0]?.[0] ?? null;

  await prisma.dash.update({
    where: { id: dash.id },
    data: {
      status: "COMPLETED",
      finalizedAt: new Date(),
      winnerUserId,
    },
  });

  revalidatePath(`/mygroups/${dash.groupId}`);
}
