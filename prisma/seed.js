// prisma/seed.js

import { PrismaClient } from "@prisma/client";

const prisma =
  new PrismaClient();

async function main() {

  const existingAdmin =
    await prisma.admin.findFirst({
      where: {
        role:
          "SUPER_ADMIN",
      },
    });

  if (existingAdmin) {

    console.log(
      "SUPER_ADMIN already exists"
    );

    return;
  }

  const admin =
    await prisma.admin.create({
      data: {

        name:
          "SUPER_ADMIN ",

        mobile:
          "1234567890",

        role:
          "SUPER_ADMIN",
      },
    });

  console.log(
    "SUPER_ADMIN created"
  );

  console.log(admin);
}

main()
  .catch((e) => {

    console.error(e);

    process.exit(1);
  })
  .finally(async () => {

    await prisma.$disconnect();
  });