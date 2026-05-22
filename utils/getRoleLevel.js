const roleLevels = {

  LOK_SABHA_USER: 1,

  VIDHAN_SABHA_USER: 2,

  BLOCK_USER: 3,

  PANCHAYAT_USER: 4,

  BOOTH_USER: 5,
};

const getRoleLevel =
  (role) => {

    return (
      roleLevels[
        role
      ] || 999
    );
  };

export default getRoleLevel;