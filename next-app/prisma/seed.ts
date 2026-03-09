import { PrismaClient, DashKind, DashMetric, DashStatus, MembershipRole } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.pledge.deleteMany();
  await prisma.activitySnapshot.deleteMany();
  await prisma.invitation.deleteMany();
  await prisma.dash.deleteMany();
  await prisma.membership.deleteMany();
  await prisma.group.deleteMany();
  await prisma.user.deleteMany();

  const [caleb, taylor, jordan] = await Promise.all([
    prisma.user.create({
      data: {
        email: "caleb@example.com",
        name: "Caleb",
        preferredCharity: "st-jude",
      },
    }),
    prisma.user.create({
      data: {
        email: "taylor@example.com",
        name: "Taylor",
        preferredCharity: "aclu",
      },
    }),
    prisma.user.create({
      data: {
        email: "jordan@example.com",
        name: "Jordan",
        preferredCharity: "unicef",
      },
    }),
  ]);

  const group = await prisma.group.create({
    data: {
      name: "Sunday Long Run Crew",
      ownerId: caleb.id,
    },
  });

  await prisma.membership.createMany({
    data: [
      { userId: caleb.id, groupId: group.id, role: MembershipRole.OWNER },
      { userId: taylor.id, groupId: group.id, role: MembershipRole.MEMBER },
      { userId: jordan.id, groupId: group.id, role: MembershipRole.MEMBER },
    ],
  });

  const dash = await prisma.dash.create({
    data: {
      title: "March Weekly Dash",
      kind: DashKind.PERIOD,
      metric: DashMetric.MILES,
      status: DashStatus.ACTIVE,
      startsAt: new Date("2026-03-01T00:00:00.000Z"),
      endsAt: new Date("2026-03-31T23:59:59.000Z"),
      groupId: group.id,
      createdById: caleb.id,
    },
  });

  await prisma.activitySnapshot.createMany({
    data: [
      { userId: caleb.id, dashId: dash.id, miles: "18.4", movingMinutes: 190 },
      { userId: taylor.id, dashId: dash.id, miles: "21.1", movingMinutes: 215 },
      { userId: jordan.id, dashId: dash.id, miles: "14.8", movingMinutes: 150 },
    ],
  });

  await prisma.pledge.createMany({
    data: [
      { userId: caleb.id, groupId: group.id, dashId: dash.id, amountCents: 2500, charityKey: "st-jude" },
      { userId: taylor.id, groupId: group.id, dashId: dash.id, amountCents: 1500, charityKey: "aclu" },
      { userId: jordan.id, groupId: group.id, dashId: dash.id, amountCents: 2000, charityKey: "unicef" },
    ],
  });

  await prisma.invitation.create({
    data: {
      groupId: group.id,
      inviterId: caleb.id,
      invitedEmail: "newfriend@example.com",
      invitedName: "New Friend",
      token: "invite_demo_token_123",
      message: "Join us for the next dash!",
      expiresAt: new Date("2026-04-10T00:00:00.000Z"),
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
