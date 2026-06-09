export const geographyHierarchyRules = {

  //
  // ROOT
  //
  STATE: null,

  //
  // UNDER STATE
  //
  LOK_SABHA: "STATE",

  //
  // UNDER LOK SABHA
  //
  DISTRICT: "LOK_SABHA",

  //
  // UNDER DISTRICT
  //
  VIDHAN_SABHA: "DISTRICT",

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