const codePrefixes = {

  LOK_SABHA: "LS",

  DISTRICT : "DS",

  VIDHAN_SABHA: "VS",

  BLOCK: "BLK",

  PANCHAYAT: "PAN",

  BOOTH: "BTH",
};

export const generateGeographyCode =
  async ({
    prisma,
    type,
    state,
  }) => {

    //
    // PREFIX
    //
    const prefix =
      codePrefixes[type];

    //
    // STATE CODE
    //
    const stateCode =
      state
        ?.substring(0, 2)
        .toUpperCase();

    //
    // COUNT EXISTING
    //
    const count =
      await prisma.geography.count({

        where: {
          type,
        },
      });

    //
    // NEXT NUMBER
    //
    const nextNumber =
      String(count + 1)
        .padStart(3, "0");

    //
    // FINAL CODE
    //
    return `${prefix}-${stateCode}-${nextNumber}`;
  };