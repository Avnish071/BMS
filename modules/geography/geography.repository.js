import prisma from "../../config/prisma.js";

// GET ALL GEOGRAPHIES
export const findManyGeographies =
  async ({
    skip,
    limit,
  }) => {

    return prisma.geography.findMany({

      skip,

      take: limit,

      orderBy: {
        createdAt: "desc",
      },

      include: {

        // PARENT
        parent: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
        // COUNTS
        _count: {
          select: {
            children: true,
            users: true,
          },
        },
      },
    });
  };


// TOTAL COUNT
export const countGeographies =
  async () => {

    return prisma.geography.count();
  };

// FIND BY ID
export const findGeographyById =
  async (id) => {

    return prisma.geography.findUnique({

      where: {
        id,
      },

      include: {

        parent: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },

        children: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },

        _count: {
          select: {
            children: true,
            users: true,
          },
        },
      },
    });
  };

// FIND TREE NODE
export const findTreeNodeById =
  async (id) => {

    return prisma.geography.findUnique({

      where: {
        id,
      },

      select: {
        id: true,
        name: true,
        type: true,
        code: true,
        state: true,
        district: true,
        subDistrict: true,
        villageTown: true,
        pincode: true,
        latitude: true,
        longitude: true,
        parentId: true,
      },
    });
  };

// FIND CHILDREN
export const findChildrenByParentId =
  async (parentId) => {

    return prisma.geography.findMany({

      where: {
        parentId,
      },

      select: {
        id: true,
      },
    });
  };

// FIND ROOTS
export const findRootGeographies =
  async () => {

    return prisma.geography.findMany({

      where: {
        parentId: null,
      },

      orderBy: {
        createdAt: "desc",
      },

      select: {
        id: true,
        name: true,
        type: true,
      },
    });
  };

// FIND ALL
export const findAllGeographies =
  async () => {

    return prisma.geography.findMany({

      select: {
        id: true,
        name: true,
        type: true,
        parentId: true,
      },
    });
  };

// ACCESSIBLE GEOGRAPHIES
export const findAccessibleGeographies =
  async ({
    geographyId,
    role,
  }) => {

    //
    // SUPER ADMIN
    //
    if (role === "SUPER_ADMIN") {

      return findAllGeographies();
    }

    //
    // ALL GEOGRAPHIES
    //
    const allGeographies =
      await findAllGeographies();

    //
    // MAP FOR O(1)
    //
    const childMap =
      new Map();

    for (const geo of allGeographies) {

      if (!childMap.has(geo.parentId)) {

        childMap.set(
          geo.parentId,
          []
        );
      }

      childMap
        .get(geo.parentId)
        .push(geo);
    }

    //
    // BFS
    //
    const result = [];

    const queue =
      childMap.get(geographyId) || [];

    while (queue.length > 0) {

      const node =
        queue.shift();

      result.push(node);

      const children =
        childMap.get(node.id) || [];

      queue.push(...children);
    }

    return result;
  };