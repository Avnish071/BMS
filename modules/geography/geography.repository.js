import prisma from "../../config/prisma.js";

//
// GET ALL GEOGRAPHIES
//
export const findManyGeographies =
  async ({
    skip,
    limit,
  }) => {

    return prisma.geography.findMany({

      skip,

      take: limit,

      orderBy: {
        createdAt:
          "desc",
      },

      include: {

        //
        // PARENT
        //
        parent: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },

        //
        // CHILD COUNT
        //
        _count: {
          select: {
            children: true,
            users: true,
          },
        },
      },
    });
  };

//
// TOTAL COUNT
//
export const countGeographies =
  async () => {

    return prisma.geography.count();
  };

//
// FIND BY ID
//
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

//
// FIND CHILD GEOGRAPHIES
//
export const findChildGeographies =
  async (parentId) => {

    return prisma.geography.findMany({

      where: {
        parentId,
      },

      orderBy: {
        createdAt:
          "desc",
      },

      select: {
        id: true,
        name: true,
        type: true,
        parentId: true,

        _count: {
          select: {
            children: true,
            users: true,
          },
        },
      },
    });
  };

//
// FIND ROOT GEOGRAPHIES
//
export const findRootGeographies =
  async () => {

    return prisma.geography.findMany({

      where: {
        parentId: null,
      },

      orderBy: {
        createdAt:
          "desc",
      },

      select: {
        id: true,
        name: true,
        type: true,
      },
    });
  };

  //
// GET ACCESSIBLE GEOGRAPHIES
//
export const findAccessibleGeographies =
  async ({
    geographyId,
    role,
  }) => {

    //
    // SUPER ADMIN
    //
    if (
      role ===
      "SUPER_ADMIN"
    ) {

      return prisma.geography.findMany({

        orderBy: {
          createdAt: "desc",
        },

        select: {
          id: true,
          name: true,
          type: true,
          parentId: true,
        },
      });
    }

    //
    // GET ALL
    //
    const allGeographies =
      await prisma.geography.findMany({

        select: {
          id: true,
          name: true,
          type: true,
          parentId: true,
        },
      });

    //
    // BFS TREE
    //
    const accessible = [];

    const queue = [
      geographyId,
    ];

    while (
      queue.length > 0
    ) {

      const currentId =
        queue.shift();

      const currentGeo =
        allGeographies.find(
          (geo) =>
            geo.id === currentId
        );

      if (
        currentGeo
      ) {

        accessible.push(
          currentGeo
        );

        const children =
          allGeographies.filter(
            (geo) =>
              geo.parentId ===
              currentId
          );

        children.forEach(
          (child) =>
            queue.push(
              child.id
            )
        );
      }
    }

    return accessible;
  };