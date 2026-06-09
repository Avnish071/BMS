import * as XLSX from "xlsx";
import * as repo from "./excel.repository.js";
import prisma from "../../config/prisma.js";
import { createUserSchema } from "../user/user.schema.js";
import { userCreationRules } from "../../utils/userCreationRules.js";
import { Forbidden, BadRequest } from "../../utils/errors.js";

export const processExcelUsers = async ({ file, creator }) => {
  if (!file) throw BadRequest("Excel file is required");

  const workbook = XLSX.read(file.buffer, { type: "buffer" });

  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  const rows = XLSX.utils.sheet_to_json(sheet);

  const allowedRoles = userCreationRules[creator.role] || [];

  const success = [];
  const failed = [];

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];

    try {
      //
      // 1. ROLE VALIDATION
      //
      if (!allowedRoles.includes(row.role)) {
        throw Forbidden(`Row ${i + 1}: You cannot create ${row.role}`);
      }

      //
      // 2. GEO VALIDATION (IMPORTANT)
      //
      const geo = await prisma.geography.findUnique({
        where: { id: row.geographyId },
      });

      if (!geo) {
        throw BadRequest(`Row ${i + 1}: Invalid geography`);
      }

      //
      // IMPORTANT: enforce subtree access
      //
      const hasAccess = await isGeoInSubtree(
        creator.geographyId,
        row.geographyId
      );

      if (!hasAccess) {
        throw Forbidden(
          `Row ${i + 1}: Geography not in your accessible tree`
        );
      }

      //
      // 3. VALIDATE SCHEMA
      //
      const validated = createUserSchema.parse({
        ...row,
        age: Number(row.age),
      });

      //
      // 4. CHECK MOBILE DUPLICATE
      //
      const exists = await prisma.user.findUnique({
        where: { mobile: validated.mobile },
      });

      if (exists) {
        throw BadRequest(`Row ${i + 1}: Mobile already exists`);
      }

      //
      // 5. CREATE USER
      //
      const user = await repo.createUser({
        ...validated,
        createdById: creator.id,
      });

      success.push(user);
    } catch (err) {
      failed.push({
        row: i + 1,
        error: err.message,
        data: row,
      });
    }
  }

  return {
    total: rows.length,
    successCount: success.length,
    failedCount: failed.length,
    success,
    failed,
  };
};

/**
 * VERY IMPORTANT:
 * checks if target geography is inside creator subtree
 */
const isGeoInSubtree = async (rootGeoId, targetGeoId) => {
  const all = await prisma.geography.findMany();

  const map = new Map();
  all.forEach((g) => map.set(g.id, g));

  const queue = [rootGeoId];

  while (queue.length) {
    const current = queue.shift();

    if (current === targetGeoId) return true;

    for (const g of all) {
      if (g.parentId === current) {
        queue.push(g.id);
      }
    }
  }

  return false;
};



export const generateUserTemplate =
  async ({ user }) => {

    // ALLOWED ROLES
    const allowedRoles =
      userCreationRules[user.role] || [];

    //
    // ACCESSIBLE GEOGRAPHIES
    //
    const geographies =
      await getAccessibleGeographies(
        user.geographyId
      );

    //
    // MAIN SHEET
    //
    const sampleData = [
      {
        name: "",
        age: "",
        gender: "",
        mobile: "",
        role: "",
        geographyId: "",
        dob: "",
        alternateMobile: "",
        whatsappPrimary: "",
        whatsappAlternate: "",
        aadhaarNumber: "",
        voterIdNumber: "",
        educationLevel: "",

        addressLine1: "",
        addressLine2: "",
        wardNumber: "",
        pincode: "",
        state: "",
        district: "",
        postOffice: "",
        policeStation: "",
        subDistrict: "",
        villageTown: "",
      },
    ];

    //
    // WORKBOOK
    //
    const workbook =
      XLSX.utils.book_new();

    //
    // USER SHEET
    //
    const userSheet =
      XLSX.utils.json_to_sheet(
        sampleData
      );

    XLSX.utils.book_append_sheet(
      workbook,
      userSheet,
      "Users"
    );

    //
    // ROLES SHEET
    //
    const roleSheet =
      XLSX.utils.json_to_sheet(
        allowedRoles.map((role) => ({
          role,
        }))
      );

    XLSX.utils.book_append_sheet(
      workbook,
      roleSheet,
      "AllowedRoles"
    );

    //
    // GEOGRAPHY SHEET
    //
    const geographySheet =
      XLSX.utils.json_to_sheet(
        geographies.map((geo) => ({
          geographyId: geo.id,
          geographyName: geo.name,
          type: geo.type,
        }))
      );

    XLSX.utils.book_append_sheet(
      workbook,
      geographySheet,
      "Geographies"
    );

    //
    // BUFFER
    //
    return XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx",
    });
  };

//
// ACCESSIBLE SUBTREE
//
const getAccessibleGeographies =
  async (startGeoId) => {

    const allGeographies =
      await prisma.geography.findMany();

    const result = [];

    const queue = [startGeoId];

    while (queue.length) {

      const currentId =
        queue.shift();

      const children =
        allGeographies.filter(
          (geo) =>
            geo.parentId === currentId
        );

      for (const child of children) {

        result.push(child);

        queue.push(child.id);
      }
    }

    return result;
  };