import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existingAdmin = await prisma.admin.findFirst({
    where: {
      mobile: "1234567890",
    },
  });

  if (existingAdmin) {
    console.log("SUPER_ADMIN already exists");
    return;
  }

  const admin = await prisma.admin.create({
    data: {
      name: "SUPER_ADMIN",
      mobile: "1234567890",
      isActive: true,
    },
  });

  console.log("SUPER_ADMIN created");
  console.log(admin);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());