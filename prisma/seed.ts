import bcrypt from "bcryptjs";
import { SEED_SENTENCES } from "../src/lib/copy";
import { prisma } from "../src/lib/db";
import { enqueueReadCount, processDueJobs, READ_FILE_ID } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

async function wipe() {
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.job.deleteMany();
  await prisma.eraCard.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.readFile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
}

async function main() {
  await wipe();

  const permissions = await Promise.all(
    PERMISSIONS.map((permission) => prisma.permission.create({ data: permission })),
  );
  const byKey = new Map(permissions.map((permission) => [permission.key, permission.id]));

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Writes years and sentences, runs READ_COUNT, and manages accounts.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Writes cards and can run the job. Cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Learner. Marks a card read and cannot change the sentence.",
    },
  });

  const link = async (roleId: string, keys: string[]) => {
    const data = keys.map((key) => {
      const permissionId = byKey.get(key);
      if (!permissionId) throw new Error(`Missing permission ${key}.`);
      return { roleId, permissionId };
    });
    await prisma.rolePermission.createMany({ data });
  };
  await link(adminRole.id, PERMISSIONS.map((permission) => permission.key));
  await link(
    staffRole.id,
    PERMISSIONS.map((permission) => permission.key).filter((key) => !STAFF_EXCLUDED.includes(key)),
  );
  await link(userRole.id, [...USER_PERMISSIONS]);

  const password = async (plain: string) => bcrypt.hash(plain, 10);
  const admin = await prisma.user.create({
    data: {
      email: "admin@eracard.test",
      name: "Helen Ward",
      passwordHash: await password("Admin12345!"),
      title: "Archivist",
      phone: "555-0148",
      desk: "Sepia desk",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@eracard.test",
      name: "Miles Cho",
      passwordHash: await password("Staff12345!"),
      title: "Desk steward",
      phone: "555-0172",
      desk: "Sepia desk",
      roleId: staffRole.id,
    },
  });
  const learner = await prisma.user.create({
    data: {
      email: "user@eracard.test",
      name: "Nora Ellis",
      passwordHash: await password("User12345!"),
      title: "Learner",
      phone: "555-0194",
      desk: "Sepia desk",
      roleId: userRole.id,
    },
  });

  const markedAt = new Date("2026-12-05T15:00:00.000Z");
  for (const card of SEED_SENTENCES) {
    await prisma.eraCard.create({
      data: {
        year: card.year,
        sentence: card.sentence,
        read: card.read,
        note: card.read ? "Seed card. Marked read." : "Seed card. Left unread.",
        authorId: admin.id,
        readerId: card.read ? learner.id : null,
        markedAt: card.read ? markedAt : null,
      },
    });
  }

  const settings: Array<[string, string]> = [
    ["companyName", "Era Card"],
    ["supportEmail", "hello@eracard.test"],
    ["deskName", "Sepia desk"],
    ["readEnabled", "true"],
  ];
  for (const [key, value] of settings) {
    await prisma.setting.create({ data: { key, value } });
  }

  await prisma.blogPost.createMany({
    data: [
      {
        slug: "one-year-one-sentence",
        title: "One year, one sentence",
        excerpt: "The year stays in the corner so the sentence can stay short and checkable.",
        authorName: "Helen Ward",
        published: true,
        publishedAt: new Date("2026-11-02T10:00:00.000Z"),
        content: `Era Card is a sepia sheet with a year stamped in the upper right. The sentence under it is one line, and it has to be a sentence a person is willing to stand behind.

An admin types the year and the sentence. The desk does not draft a second sentence, and it does not call a model to fill the card. If the line is wrong, someone with write access replaces it.

A learner's work is smaller. They mark the card read after they have read it, or they clear the mark if it was a mistake. The sentence does not change when the mark changes.`,
      },
      {
        slug: "what-read-count-files",
        title: "What READ_COUNT files",
        excerpt: "The job writes how many cards are marked read. Unread cards stay on the shelf and add nothing.",
        authorName: "Helen Ward",
        published: true,
        publishedAt: new Date("2026-11-12T10:00:00.000Z"),
        content: `READ_COUNT looks at the shelf and stores the number of cards with a read mark. That stored number is the filed count. Cards that are not marked read remain visible and contribute zero.

The job runs from the office button, which queues the work if nothing is waiting and then processes due jobs. npm run jobs processes jobs that are already queued. There is no separate timer and no Redis queue.

readEnabled is the flag. While it is on, the job can replace the filed count. While it is off, the job records a skip and leaves the stored number where it was. Marks you already saved stay readable either way.`,
      },
      {
        slug: "three-sentences-on-the-shelf",
        title: "Three sentences on the seed shelf",
        excerpt: "The seed keeps three short sentences. Two cards are marked read, so the filed count is 2.",
        authorName: "Helen Ward",
        published: true,
        publishedAt: new Date("2026-11-20T10:00:00.000Z"),
        content: `The seed shelf has three cards and no others.

1969: People landed on the Moon. On 20 July 1969, Neil Armstrong and Buzz Aldrin of Apollo 11 stepped onto the lunar surface. Michael Collins remained in orbit. The card is marked read.

1955: The Montgomery bus boycott began. Rosa Parks was arrested in Montgomery on 1 December 1955. The boycott of city buses began on 5 December 1955. The card is marked read.

1989: The Berlin Wall opened. On the evening of 9 November 1989, crossings opened and people passed through the checkpoints. The card is not marked read, so it does not add to the filed count.

Two cards are marked read. After READ_COUNT runs, the filed count is 2.`,
      },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Priya Nand",
        role: "Reading tutor",
        quote: "The year sits in the corner, so I do not hunt for it inside the sentence.",
        sortOrder: 1,
      },
      {
        name: "Owen Blake",
        role: "Evening learner",
        quote: "I marked two cards read. After the job ran, the filed count said 2.",
        sortOrder: 2,
      },
      {
        name: "Lila Berg",
        role: "Desk steward",
        quote: "I can add a sentence. I still cannot delete a user from this desk.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Reading slip",
        slug: "reading-slip",
        priceText: "$0",
        period: "for one learner",
        description: "A learner marks cards read and can download the short CSV.",
        features: "Mark cards read\nSee the filed count\nDark and light paper",
        sortOrder: 1,
      },
      {
        name: "Desk",
        slug: "desk",
        priceText: "$18",
        period: "a month, listed only",
        description: "A steward writes sentences and reads the queue. No checkout on this install.",
        features: "Write a year and a sentence\nRead the audit log\nStaff still cannot delete users",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Archive",
        slug: "archive",
        priceText: "$42",
        period: "a month, listed only",
        description: "An admin runs READ_COUNT, edits roles, and exports the full shelf.",
        features: "Run READ_COUNT\nEdit roles\nDetailed CSV",
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      { name: "Sepia card", note: "Warm laid paper, about the size of a large index card." },
      { name: "Year stamp", note: "Brown ink in the upper right of every card." },
      { name: "Shelf slip", note: "One line that holds the filed count after READ_COUNT runs." },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Nora Ellis",
      email: "user@eracard.test",
      subject: "Filed count",
      message:
        "Please confirm the filed count is the number of cards marked read. The 1989 card should stay on the shelf and stay out of the count until it is marked read.",
    },
  });

  await enqueueReadCount(admin.id);
  await processDueJobs();

  const file = await prisma.readFile.findUnique({ where: { id: READ_FILE_ID } });
  const readCards = await prisma.eraCard.count({ where: { read: true } });
  const total = await prisma.eraCard.count();
  if (total !== 3 || readCards !== 2 || file?.readCount !== 2) {
    throw new Error(
      `Expected 3 cards, 2 marked read, filed count 2. Got cards ${total}, read ${readCards}, filed ${file?.readCount ?? "none"}.`,
    );
  }

  await enqueueReadCount(admin.id);
  console.log("Seeded Era Card. Filed count 2. readEnabled is on. One READ_COUNT job is waiting.");
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
