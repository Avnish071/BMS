export const userCreationRules = {
  SUPER_ADMIN: [
    "LOK_SABHA_USER",
    "DISTRICT_USER",
    "VIDHAN_SABHA_USER",
    "BLOCK_USER",
    "PANCHAYAT_USER",
    "BOOTH_USER",
  ],

  LOK_SABHA_USER: [
    "DISTRICT_USER",
    "VIDHAN_SABHA_USER",
    "BLOCK_USER",
    "PANCHAYAT_USER",
    "BOOTH_USER",
  ],

  DISTRICT_USER:[
     "VIDHAN_SABHA_USER",
      "BLOCK_USER",
    "PANCHAYAT_USER",
    "BOOTH_USER",
  ],

  VIDHAN_SABHA_USER: [
    "BLOCK_USER",
    "PANCHAYAT_USER",
    "BOOTH_USER",
  ],

  BLOCK_USER: [
    "PANCHAYAT_USER",
    "BOOTH_USER",
  ],

  PANCHAYAT_USER: [
    "BOOTH_USER",
  ],

  BOOTH_USER: [],
};