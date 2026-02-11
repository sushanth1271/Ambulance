<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">


<h1>🚑 Ambulance Emergency Management System</h1>
<h3>React + WebRTC + Node.js + MongoDB</h3>

<div class="badges">
<img src="https://img.shields.io/github/stars/your-username/ambulance-reactjs-project?style=social">
<img src="https://img.shields.io/github/forks/your-username/ambulance-reactjs-project?style=social">
<img src="https://img.shields.io/github/license/your-username/ambulance-reactjs-project">
<img src="https://img.shields.io/github/last-commit/your-username/ambulance-reactjs-project">
</div>

<hr>

<h2>🧠 Project Description</h2>
<p>
A <strong>Full-Stack Ambulance Emergency Response System</strong> designed to reduce emergency response time by enabling real-time ambulance booking, live tracking, WebRTC video/audio calls, hospital coordination, and emergency alert notifications.
</p>

<hr>

<h2>🏗️ System Architecture</h2>

<pre>
[ Patient / User ]
        |
        v
[ React Frontend (Vite + Tailwind) ]
        |
        v
[ Node.js + Express Backend ]
        |
        +----------------------+
        | MongoDB Database     |
        | JWT Authentication   |
        | Multer File Upload   |
        +----------------------+
        |
        v
[ Socket.io Real-Time Server ]
        |
        v
[ WebRTC / PeerJS Video Calls ]
</pre>

<hr>

<h2>🔄 Application Flow</h2>

<pre>
User Requests Ambulance
        ↓
Request Sent to Backend API
        ↓
Stored in MongoDB
        ↓
Real-time update via Socket.io
        ↓
Ambulance Driver Accepts
        ↓
Live Call via WebRTC
        ↓
Hospital Coordination
</pre>

<hr>

<h2>🎯 Core Features</h2>

<ul>
<li>🚨 Instant ambulance booking</li>
<li>📍 Real-time updates using Socket.io</li>
<li>📞 WebRTC secure video/audio calls</li>
<li>🔐 JWT Authentication</li>
<li>📂 Medical file uploads</li>
<li>🎨 Modern UI using Tailwind + Framer Motion</li>
</ul>

<hr>

<h2>🛠️ Tech Stack</h2>

<h3>Frontend</h3>
<ul>
<li>React</li>
<li>Vite</li>
<li>Tailwind CSS</li>
<li>Axios</li>
</ul>

<h3>Backend</h3>
<ul>
<li>Node.js</li>
<li>Express</li>
<li>MongoDB</li>
<li>Socket.io</li>
<li>WebRTC</li>
</ul>

<hr>

<h2>📁 Project Structure</h2>

<pre>
ambulance_reactjs_project/
│
├── test/                 # Frontend
│   └── src/
│
├── webrtc-backend/       # Backend
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── server.js
</pre>

<hr>

<h2>⚙️ Installation Guide</h2>

<h3>Clone Repo</h3>
<pre>
git clone https://github.com/your-username/ambulance-reactjs-project.git
cd ambulance-reactjs-project
</pre>

<h3>Frontend Setup</h3>
<pre>
cd test
npm install
npm run dev
</pre>

<h3>Backend Setup</h3>
<pre>
cd webrtc-backend
npm install
node index.js
</pre>

<hr>

<h2>🔑 Environment Variables</h2>

<pre>
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
PORT=5000
</pre>

<hr>

<h2>📸 Project Screenshots</h2>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 15px; margin-top: 15px;">

  <img src="image1.png" style="width: 100%; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.15);" alt="Project Screenshot 1">
  <img src="image2.png" style="width: 100%; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.15);" alt="Project Screenshot 2">
  <img src="image3.png" style="width: 100%; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.15);" alt="Project Screenshot 3">
  <img src="image4.png" style="width: 100%; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.15);" alt="Project Screenshot 4">
  <img src="image4.png" style="width: 100%; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.15);" alt="Project Screenshot 5">

</div>

<h2>🚀 Future Enhancements</h2>

<ul>
<li>📍 Live GPS ambulance tracking</li>
<li>📱 Mobile app version</li>
<li>🧠 AI emergency priority detection</li>
<li>📊 Admin analytics dashboard</li>
<li>🌐 Multi-language support</li>
</ul>

<hr>

<h2>👨‍💻 Developer</h2>

<p>
<strong>Sushanth Acharya</strong><br>
🎓 MCA Graduate<br>
💻 Software Developer<br>
📍 Karnataka, India
</p>

<hr>

<h2>📜 License</h2>
<p>Licensed under ISC License</p>

</div>
</body>
</html>
