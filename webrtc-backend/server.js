// ✅ Load environment variables
require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ✅ Import MongoDB models
const User = require("./models/User");

const MONGO_URI = process.env.MONGO_URI;
const JWT_SECRET = process.env.JWT_SECRET || "secretkey123";
if (!MONGO_URI) throw new Error("❌ MONGO_URI is not set in .env file!");

// ✅ Initialize app
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // You can restrict this to your frontend origin later
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect(MONGO_URI, {})
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// ✅ Video Schema
const videoSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  url: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
  size: Number,
  mimetype: String
});
const Video = mongoose.model("Video", videoSchema);

// ✅ WebRTC Signaling
// server.js or wherever your io is set up
io.on("connection", (socket) => {
  console.log("🔌 New user connected:", socket.id);

  // When user joins a room
  socket.on("join-room", (roomId, userId) => {
    socket.join(roomId);
    console.log(`📞 ${userId} joined room: ${roomId}`);
    socket.to(roomId).emit("user-connected", userId);
  });

  // WebRTC Signaling Events
  socket.on("offer", ({ roomId, offer, sender }) => {
    console.log("📤 Offer received from", sender);
    socket.to(roomId).emit("offer", { offer, sender });
  });

  socket.on("answer", ({ roomId, answer, sender }) => {
    console.log("📤 Answer received from", sender);
    socket.to(roomId).emit("answer", { answer, sender });
  });

  socket.on("ice-candidate", ({ roomId, candidate, sender }) => {
    console.log("📤 ICE Candidate from", sender);
    socket.to(roomId).emit("ice-candidate", { candidate, sender });
  });

  // When user leaves a room manually
  socket.on("leave-room", ({ roomId, userId }) => {
    socket.leave(roomId);
    console.log(`🚪 ${userId} left room: ${roomId}`);
    socket.to(roomId).emit("user-disconnected", userId);
  });

  // Handle disconnection
  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
    // Optional: broadcast disconnection to all rooms if needed
    // You can loop through rooms and emit 'user-disconnected'
  });
});


// ✅ Ensure uploads folder
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// ✅ Multer Config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

// ✅ Upload video
app.post("/upload", upload.single("video"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  try {
    const newVideo = new Video({
      filename: req.file.filename,
      url: `http://localhost:5000/videos/${req.file.filename}`,
      size: req.file.size,
      mimetype: req.file.mimetype
    });
    await newVideo.save();

    res.json({
      message: "✅ Video uploaded successfully",
      filename: req.file.filename,
      url: newVideo.url
    });
  } catch (error) {
    console.error("❌ Save failed:", error);
    res.status(500).json({ error: "❌ Failed to save video metadata" });
  }
});

// ✅ Serve Uploaded Videos
app.use("/videos", express.static(uploadDir));

// ✅ Video routes
app.get("/videos", async (req, res) => {
  try {
    const videos = await Video.find().sort({ uploadedAt: -1 });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: "❌ Failed to fetch videos" });
  }
});

app.get("/videos/:id", async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ error: "Video not found" });
    res.json(video);
  } catch (error) {
    res.status(500).json({ error: "❌ Failed to fetch video" });
  }
});

app.delete("/videos/:id", async (req, res) => {
  try {
    const video = await Video.findByIdAndDelete(req.params.id);
    if (!video) return res.status(404).json({ error: "Video not found" });

    const filePath = path.join(uploadDir, video.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    res.json({ message: "✅ Video deleted" });
  } catch (error) {
    res.status(500).json({ error: "❌ Failed to delete video" });
  }
});

app.put("/videos/:id", async (req, res) => {
  const { filename } = req.body;
  try {
    const video = await Video.findByIdAndUpdate(req.params.id, { filename }, { new: true });
    if (!video) return res.status(404).json({ error: "Video not found" });
    res.json({ message: "✅ Video updated", video });
  } catch (error) {
    res.status(500).json({ error: "❌ Failed to update video" });
  }
});

// ✅ Register
app.post("/register", async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ error: "Please provide email, password, and role" });
  }

  const existingUser = await User.findOne({ username: email });
  if (existingUser) return res.status(400).json({ error: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    username: email,
    passwordHash: hashedPassword,
    role: role
  });

  await newUser.save();
  console.log("✅ New user registered:", email);

  res.status(201).json({ message: "✅ User registered successfully" });
});

// ✅ Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  console.log("🔐 Login attempt:", email);

  const user = await User.findOne({ username: email });
  if (!user) {
    console.log("❌ User not found");
    return res.status(400).json({ error: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    console.log("❌ Invalid password");
    return res.status(400).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: "2h" });

  console.log("✅ Login successful:", email);
  res.json({ message: "✅ Login successful", token, role: user.role });
});

// ✅ Root route
app.get("/", (req, res) => {
  res.send("🚀 Ambulance Video Communication Backend is Running!");
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
