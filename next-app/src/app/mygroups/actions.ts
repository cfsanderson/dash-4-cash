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
