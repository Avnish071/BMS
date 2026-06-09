import multer from "multer";

// STORAGE
const storage =
  multer.diskStorage({

    destination:
      function (req, file, cb) {
console.log(files?.photo?.[0]);
        cb(
          null,
          "uploads/users"
        );
      },
      
    filename:
      function (req, file, cb) {

        const uniqueName =
          Date.now() +
          "-" +
          file.originalname;

        cb(null, uniqueName);
      },
  });

// FILE FILTER
const fileFilter =
  (req, file, cb) => {

    const allowedTypes = [

      "image/jpeg",
      "image/png",
      "image/jpg",
      "application/pdf",
    ];

    if (
      allowedTypes.includes(
        file.mimetype
      )
    ) {

      cb(null, true);

    } else {

      cb(
        new Error(
          "Invalid file type"
        ),
        false
      );
    }
  };

// MULTER
const upload = multer({

  storage,

  fileFilter,

  limits: {
    fileSize:
      5 * 1024 * 1024,
  },
});

export default upload;



