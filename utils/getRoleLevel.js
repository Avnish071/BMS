const roleLevels = {

 LOK_SABHA_USER: 1,
 
  DISTRICT_USER:2,

  VIDHAN_SABHA_USER: 3,

  BLOCK_USER: 4,

  PANCHAYAT_USER: 5,

  BOOTH_USER: 6,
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