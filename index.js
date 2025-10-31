const express = require("express");
const app = express();
const multer = require("multer");
const path = require("path");

app.use(express.json());

// Serve uploaded images
app.use("/imagestore", express.static("imagestore"));

// Multer storage setup
const storage = multer.diskStorage({
  destination: "./imagestore",  // ✅ fixed folder name
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const uploadImage = multer({ storage });

// Image upload route
app.post("/upload", uploadImage.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Image upload failed" });
  }
  res.status(201).json({
    message: "Image uploaded successfully",
    filePath: `/imagestore/${req.file.filename}`
  });
});

// Start server
app.listen(7000, () => {
  console.log("Server running on port 3000");
});
