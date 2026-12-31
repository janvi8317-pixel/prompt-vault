
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create Storage Folder
const createStorage = (folder) => {

    const uploadPath = path.join(
        __dirname,
        "..",
        "uploads",
        folder
    );

    // Create folder if it does not exist
    fs.mkdirSync(uploadPath, { recursive: true });

    return multer.diskStorage({

        destination: (req, file, cb) => {
            cb(null, uploadPath);
        },

        filename: (req, file, cb) => {

            const ext = path.extname(file.originalname);

            const uniqueName =
                `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;

            cb(null, uniqueName);
        }

    });
};

// Image File Filter
const fileFilter = (req, file, cb) => {

    const allowed = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (allowed.includes(file.mimetype)) {

        cb(null, true);

    } else {

        cb(new Error("Only JPG, PNG and WEBP images allowed"));

    }
};

// Profile Image Upload
const profileUpload = multer({

    storage: createStorage("profiles"),

    fileFilter: fileFilter,

    limits: {
        fileSize: 2 * 1024 * 1024
    }

});

// Category Image Upload
const categoryUpload = multer({

    storage: createStorage("categories"),

    fileFilter: fileFilter,

    limits: {
        fileSize: 2 * 1024 * 1024
    }

});

// Export Middleware
module.exports = {
    profileUpload,
    categoryUpload
};
