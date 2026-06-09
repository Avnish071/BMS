import prisma from "../../config/prisma.js";

export const createUser = async (data) => {
  return prisma.user.create({
    data: {
      name: data.name,
      age: data.age,
      gender: data.gender,
      dob: data.dob ? new Date(data.dob) : null,
      mobile: data.mobile,
      alternateMobile: data.alternateMobile,
      whatsappPrimary: data.whatsappPrimary || false,
      whatsappAlternate: data.whatsappAlternate || false,

      aadhaarNumber: data.aadhaarNumber,
      voterIdNumber: data.voterIdNumber,

      photo: data.photo,
      aadhaarDocument: data.aadhaarDocument,
      voterIdDocument: data.voterIdDocument,

      educationLevel: data.educationLevel,
      role: data.role,
      geographyId: data.geographyId,

      createdById: data.createdById,

      address: data.address
        ? {
            create: data.address,
          }
        : undefined,
    },
    include: {
      geography: true,
      address: true,
    },
  });
};