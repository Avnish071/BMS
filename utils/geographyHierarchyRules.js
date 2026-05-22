export const geographyHierarchyRules = {

  //
  // ROOT
  //
  LOK_SABHA: null,

  //
  // UNDER LOK SABHA
  //
  VIDHAN_SABHA: "LOK_SABHA",

  //
  // UNDER VIDHAN SABHA
  //
  BLOCK: "VIDHAN_SABHA",

  //
  // UNDER BLOCK
  //
  PANCHAYAT: "BLOCK",

  //
  // UNDER PANCHAYAT
  //
  BOOTH: "PANCHAYAT",
};