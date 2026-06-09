import prisma from "../../config/prisma.js";

import * as repository from "./geography.repository.js";

import { BadRequest, NotFound } from "../../utils/errors.js";

import { geographyHierarchyRules } from "../../utils/geographyHierarchyRules.js";

import { logActivity } from "../../utils/activityLogger.js";

// CREATE GEOGRAPHY
export const createGeography = async ({ body, creator }) => {
  const {
    name,
    type,
    code,
    parentId,

    state,
    district,
    subDistrict,
    villageTown,
    pincode,
    latitude,
    longitude,
  } = body;

  // EXPECTED PARENT
  const expectedParent = geographyHierarchyRules[type];

  // ROOT VALIDATION
  if (expectedParent === null && parentId) {
    throw BadRequest(`${type} cannot have parent`);
  }

  // PARENT VALIDATION
  let parent = null;

  if (expectedParent !== null) {
    if (!parentId) {
      throw BadRequest(`${type} requires parent geography`);
    }

    parent = await repository.findGeographyById(parentId);

    if (!parent) {
      throw BadRequest("Parent geography not found");
    }

    //
    // TYPE VALIDATION
    //
    if (parent.type !== expectedParent) {
      throw BadRequest(`${type} must be under ${expectedParent}`);
    }
  }

  //
  // DUPLICATE VALIDATION
  //
  const existing = await prisma.geography.findFirst({
    where: {
      name,
      type,
      parentId: parentId || null,
    },
  });

  if (existing) {
    throw BadRequest(`${type} already exists under this hierarchy`);
  }

  //
  // CODE VALIDATION
  //
  const existingCode = await prisma.geography.findFirst({
    where: {
      code,
    },
  });

  if (existingCode) {
    throw BadRequest("Code already exists");
  }

  //
  // CREATE
  //
  const geography = await prisma.geography.create({
    data: {
      name,
      type,
      code,

      parentId: parentId || null,

      //
      // LOCATION
      //
      state: type === "STATE" ? state : parent?.state || null,

      district: type === "DISTRICT" ? district : parent?.district || null,

      subDistrict: subDistrict || parent?.subDistrict || null,

      villageTown: villageTown || parent?.villageTown || null,

      pincode: pincode || parent?.pincode || null,

      latitude: latitude || parent?.latitude || null,

      longitude: longitude || parent?.longitude || null,
    },
  });

  //
  // ACTIVITY LOG
  //
  await logActivity({
    performedById: creator.id,
    action: "CREATE",
    entity: "GEOGRAPHY",
    entityId: geography.id,
    description: `${creator.name} created geography ${geography.name}`,
  });

  return geography;
};

//
// GET ALL
//
export const getAllGeographies = async (user) => {

  //
  // COMMON INCLUDE
  //
  const geographyInclude = {

    parent: true,

    children: true,

    _count: {
      select: {
        users: true,
      },
    },
  };

  //
  // SUPER ADMIN
  //
  if (
    user.role === "SUPER_ADMIN" ||
    user.type === "ADMIN"
  ) {

    return prisma.geography.findMany({

      include: geographyInclude,

      orderBy: {
        createdAt: "desc",
      },
    });
  }

  //
  // MY GEOGRAPHY
  //
  const myGeo =
    await prisma.geography.findUnique({

      where: {
        id: user.geographyId,
      },
    });

  if (!myGeo) {
    return [];
  }

  //
  // GET ALL
  //
  const all =
    await prisma.geography.findMany({

      include: geographyInclude,
    });

  //
  // ANCESTORS
  //
  const ancestors =
    new Set();

  let current = myGeo;

  while (current?.parentId) {

    ancestors.add(
      current.parentId
    );

    current =
      all.find(
        (g) =>
          g.id ===
          current.parentId
      );
  }

  //
  // DESCENDANTS
  //
  const descendants =
    new Set();

  const queue = [
    user.geographyId,
  ];

  while (queue.length > 0) {

    const id =
      queue.shift();

    descendants.add(id);

    const children =
      all
        .filter(
          (g) =>
            g.parentId === id
        )
        .map(
          (g) => g.id
        );

    queue.push(...children);
  }

  //
  // ALLOWED IDS
  //
  const allowedIds =
    new Set([
      ...ancestors,
      ...descendants,
    ]);

  //
  // FILTER
  //
  return all.filter(
    (g) =>
      allowedIds.has(g.id)
  );
};
//
// GET SINGLE
//
export const getGeographyById = async (id) => {
  const geography = await prisma.geography.findUnique({
    where: {
      id,
    },

    include: {
      parent: true,
      children: true,
    },
  });

  if (!geography) {
    throw NotFound("Geography not found");
  }

  return geography;
};

//
// GET CHILDREN
//
export const getChildGeographies = async (id) => {
  return repository.findChildrenByParentId(id);
};

//
// ACCESSIBLE GEOGRAPHIES
//
export const getAccessibleGeographies = async ({ geographyId, role }) => {
  return repository.findAccessibleGeographies({
    geographyId,
    role,
  });
};

const buildTree = async (id) => {
  const geography = await repository.findTreeNodeById(id);

  if (!geography) {
    return null;
  }

  const children = await repository.findChildrenByParentId(id);

  const childTree = await Promise.all(
    children.map((child) => buildTree(child.id)),
  );

  return {
    ...geography,

    children: childTree,
  };
};
// GET MY TREE
export const getMyGeographyTree = async (user) => {
  // SUPER ADMIN
  if (user.role === "SUPER_ADMIN") {
    const roots = await repository.findRootGeographies();

    return Promise.all(roots.map((root) => buildTree(root.id)));
  }

  // NORMAL USER
  return buildTree(user.geographyId);
};

// UPDATE
export const updateGeography = async ({ id, body }) => {
  const existing = await repository.findGeographyById(id);

  if (!existing) {
    throw NotFound("Geography not found");
  }

  return prisma.geography.update({
    where: {
      id,
    },

    data: {
      name: body.name,
    },
  });
};

// DELETE
export const deleteGeography = async (id) => {
  const existing = await repository.findGeographyById(id);

  if (!existing) {
    throw NotFound("Geography not found");
  }

  // CHECK CHILDREN
  const children = await repository.findChildrenByParentId(id);

  if (children.length > 0) {
    throw BadRequest("Cannot delete geography with child geographies");
  }

  // CHECK USERS
  const users = await prisma.user.count({
    where: {
      geographyId: id,
    },
  });

  if (users > 0) {
    throw BadRequest("Cannot delete geography with users");
  }

  await prisma.geography.delete({
    where: {
      id,
    },
  });

  return true;
};
