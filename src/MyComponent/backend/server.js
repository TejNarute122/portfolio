const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const uploadsPath = path.join(__dirname, "uploads");
const certificatePath = path.join(uploadsPath, "certificates");

if (!fs.existsSync(certificatePath)) fs.mkdirSync(certificatePath, { recursive: true });

app.use('/uploads', express.static(uploadsPath));

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "portfolioDB",
};


















const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, certificatePath);
  },
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${file.originalname}`;
    cb(null, unique);
  },
});
const upload = multer({ storage });


// ===== Admin Login and Password Change =====
app.post("/api/admin/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM admin WHERE username = ?", [username]);
    await connection.end();

    if (rows.length === 0) return res.status(401).json({ success: false, error: "Invalid credentials" });

    const admin = rows[0];
    const isMatch = await bcrypt.compare(password, admin.password);
    res.json({ success: isMatch });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});


// ===== Change Admin Password =====
app.post("/api/admin/change-password", async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM admin LIMIT 1");
    const admin = rows[0];

    const isMatch = await bcrypt.compare(oldPassword, admin.password);
    if (!isMatch) {
      await connection.end();
      return res.status(400).json({ success: false, error: "Old password incorrect" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    await connection.execute("UPDATE admin SET password = ? WHERE id = ?", [hashed, admin.id]);
    await connection.end();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});
// ===== Certificate Upload and Management =====
app.post("/api/certificates", upload.single("certificate"), async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, error: "No certificate uploaded" });
  const filePath = `/uploads/certificates/${req.file.filename}`;

  try {
    const connection = await mysql.createConnection(dbConfig);
    await connection.execute("INSERT INTO certificates (image_path) VALUES (?)", [filePath]);
    await connection.end();
    res.json({ success: true });
  } catch (err) {
    console.error("Certificate upload error:", err);
    res.status(500).json({ success: false, error: "Database error" });
  }
});
// Get all certificates
app.get("/api/certificates", async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM certificates");
    await connection.end();

    res.json(rows); // Send the list of certificates
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// Get a specific certificate by ID
app.delete("/api/certificates/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM certificates WHERE id = ?", [id]);
    if (rows.length === 0) {
      await connection.end();
      return res.status(404).json({ success: false, message: "Certificate not found" });
    }

    const filePath = path.join(__dirname, rows[0].image_path);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await connection.execute("DELETE FROM certificates WHERE id = ?", [id]);
    await connection.end();
    res.json({ success: true });
  } catch (err) {
    console.error("Delete certificate error:", err);
    res.status(500).json({ success: false, error: "Database error" });
  }
});

// ===== Contact Form Submission =====
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  try {
    const connection = await mysql.createConnection(dbConfig);
    await connection.execute(
      "INSERT INTO contact (name, email, message) VALUES (?, ?, ?)",
      [name, email, message]
    );
    await connection.end();
    res.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    res.status(500).json({ success: false, error: "Database error" });
  }
});
// ===== Get All Contacts =====
app.get("/api/contacts", async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM contact");
    await connection.end();
    res.json(rows);
  } catch (err) {
    console.error("Fetch contacts error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// ===== Delete Contact =====
app.delete("/api/contacts/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM contact WHERE id = ?", [id]);
    if (rows.length === 0) {
      await connection.end();
      return res.status(404).json({ success: false, message: "Contact not found" });
    }

    await connection.execute("DELETE FROM contact WHERE id = ?", [id]);
    await connection.end();
    res.json({ success: true });
  } catch (err) {
    console.error("Delete contact error:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});


// ===== Get All Projects =====
app.get("/api/projects", async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM projects");
    await connection.end();

    const projects = rows.map((project) => ({
      id: project.id,
      name: project.project_name,
      description: project.description,
      image_paths: project.image_paths ? JSON.parse(project.image_paths) : [], // ✅ Parse JSON
      github_link: project.github_link,
      uploaded_at: project.uploaded_at,
    }));

    res.json(projects);
  } catch (err) {
    console.error("Fetch projects error:", err);
    res.status(500).json({ error: "Database error" });
  }
});


// ===== Project Upload and Management =====

// Create a separate folder for projects
const projectPath = path.join(uploadsPath, "projects");
if (!fs.existsSync(projectPath)) fs.mkdirSync(projectPath, { recursive: true });

// Multer config for projects
const projectStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, projectPath);
  },
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${file.originalname}`;
    cb(null, unique);
  },
});
const projectUpload = multer({ storage: projectStorage });
// POST /api/projects - Add project
app.post("/api/projects", projectUpload.array("images", 10), async (req, res) => {
  const { project_name, description, github_link } = req.body;
  const imagePaths = req.files.map((file) => `/uploads/projects/${file.filename}`);

  if (!project_name || !description || imagePaths.length === 0) {
    return res.status(400).json({ success: false, error: "All fields required" });
  }

  try {
    const connection = await mysql.createConnection(dbConfig);
    await connection.execute(
      "INSERT INTO projects (project_name, description, image_paths, github_link) VALUES (?, ?, ?, ?)",
      [project_name, description, JSON.stringify(imagePaths), github_link]
    );
    await connection.end();
    res.json({ success: true });
  } catch (err) {
    console.error("Project upload error:", err);
    res.status(500).json({ success: false, error: "Database error" });
  }
});

// GET /api/projects - fetch all projects
app.get("/api/projects", async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM projects ORDER BY id DESC");
    await connection.end();

    const projects = rows.map((project) => ({
      id: project.id,
      project_name: project.project_name,
      description: project.description,
      image_paths: project.image_paths ? JSON.parse(project.image_paths) : [],
      github_link: project.github_link,
      uploaded_at: project.uploaded_at,
    }));

    res.json(projects);
  } catch (err) {
    console.error("Fetch projects error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// DELETE /api/projects/:id - Delete a project
app.delete("/api/projects/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM projects WHERE id = ?", [id]);
    if (rows.length === 0) {
      await connection.end();
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    const imagePaths = JSON.parse(rows[0].image_paths);
    // Delete images from disk
    imagePaths.forEach((imgPath) => {
      const fullPath = path.join(__dirname, imgPath);
      if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
    });

    await connection.execute("DELETE FROM projects WHERE id = ?", [id]);
    await connection.end();
    res.json({ success: true });
  } catch (err) {
    console.error("Delete project error:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});
// PUT /api/projects/:id - Update a project
app.put("/api/projects/:id", projectUpload.array("images", 10), async (req, res) => {
  const { id } = req.params;
  const { project_name, description, github_link } = req.body;

  try {
    const connection = await mysql.createConnection(dbConfig);

    // Check if project exists
    const [rows] = await connection.execute("SELECT * FROM projects WHERE id = ?", [id]);
    if (rows.length === 0) {
      await connection.end();
      return res.status(404).json({ success: false, error: "Project not found" });
    }

    const oldImagePaths = JSON.parse(rows[0].image_paths);

    let newImagePaths = oldImagePaths;

    // If new images uploaded, replace existing images
    if (req.files && req.files.length > 0) {
      // Delete old images from disk
      oldImagePaths.forEach((imgPath) => {
        const fullPath = path.join(__dirname, imgPath);
        if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
      });

      newImagePaths = req.files.map((file) => `/uploads/projects/${file.filename}`);
    }

    await connection.execute(
      "UPDATE projects SET project_name = ?, description = ?, github_link = ?, image_paths = ? WHERE id = ?",
      [project_name, description, github_link, JSON.stringify(newImagePaths), id]
    );

    await connection.end();
    res.json({ success: true });
  } catch (err) {
    console.error("Update project error:", err);
    res.status(500).json({ success: false, error: "Database error" });
  }
});













// ===== Gallery Management =====
// Multer for gallery uploads
const galleryStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/gallery");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});
const galleryUpload = multer({ storage: galleryStorage });

// Ensure folder exists (optional)
const fss = require("fs");
if (!fss.existsSync("uploads/gallery")) {
  fss.mkdirSync("uploads/gallery", { recursive: true });
}

// Get all gallery images
app.get("/api/gallery", async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM gallery ORDER BY uploaded_at DESC");
    res.json(rows);
    await connection.end();
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch gallery images" });
  }
});

// Upload new gallery image
app.post("/api/gallery", galleryUpload.single("galleryImage"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No image uploaded" });
  try {
    const imagePath = `/uploads/gallery/${req.file.filename}`;
    const connection = await mysql.createConnection(dbConfig);
    await connection.execute("INSERT INTO gallery (image_path) VALUES (?)", [imagePath]);
    res.json({ success: true });
    await connection.end();
  } catch (err) {
    res.status(500).json({ error: "Failed to upload image" });
  }
});

// Delete gallery image
app.delete("/api/gallery/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM gallery WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Image not found" });

    const imagePath = `.${rows[0].image_path}`;
    if (fss.existsSync(imagePath)) fss.unlinkSync(imagePath);

    await connection.execute("DELETE FROM gallery WHERE id = ?", [id]);
    res.json({ success: true });
    await connection.end();
  } catch (err) {
    res.status(500).json({ error: "Failed to delete image" });
  }
});




app.listen(5000, () => {
  console.log("✅ Server running at http://localhost:5000");
});    