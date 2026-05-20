export const userCreationRules = {

  LOK_SABHA: [
    "VIDHAN_SABHA",
    "BLOCK",
    "PANCHAYAT",
    "BOOTH",
  ],

  VIDHAN_SABHA: [
    "BLOCK",
    "PANCHAYAT",
    "BOOTH",
  ],

  BLOCK: [
    "PANCHAYAT",
    "BOOTH",
  ],

  PANCHAYAT: [
    "BOOTH",
  ],

  BOOTH: [],
};