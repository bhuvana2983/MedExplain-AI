# 🩺 MedExplain AI

An AI-powered medical report analyzer where doctors upload PDF reports and receive structured AI summaries with key findings, risk level, and recommendations.

## 🔗 Live Demo
- **Frontend:** https://med-explain-ai.vercel.app
- **Backend API:** https://medexplain-ai.onrender.com

---

## 🚀 Features

- 🔐 JWT Authentication with role-based access (Doctor / Admin)
- 📄 PDF upload and automatic text extraction
- 🤖 AI-powered structured medical analysis using LLaMA 3.3 70B (Groq)
- 📋 Key Findings, Risk Level, Recommendations, Patient Summary
- 🗂️ Persistent report history per doctor
- 📱 Clean responsive dashboard UI

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI Model | LLaMA 3.3 70B via Groq API |
| Auth | JWT, bcryptjs |
| PDF Processing | multer, pdf-parse |
| Deployment | Vercel (frontend), Render (backend) |

---

## 📁 Project Structure
MedExplain-AI/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── reportController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Report.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── reportRoutes.js
│   ├── services/
│   │   └── aiService.js
│   └── server.js
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── Login.jsx
│       │   └── Dashboard.jsx
│       └── App.jsx
└── README.md

---

## ⚙️ Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/bhuvana2983/MedExplain-AI.git
cd MedExplain-AI
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

```bash
node server.js
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 🔄 How It Works

1. Doctor registers and logs in → receives JWT token
2. Doctor uploads a patient PDF report
3. Backend extracts text from PDF using pdf-parse
4. Extracted text is sent to Groq AI (LLaMA 3.3 70B) with a structured medical prompt
5. AI returns: Key Findings → Risk Level → Recommendations → Patient Summary
6. Summary is saved to MongoDB with doctor ID, filename, patient name
7. Doctor can view all past reports from the dashboard

---

## 📸 Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Doctor Dashboard
![Dashboard](screenshots/dashboard.png)

### AI Medical Summary
![AI Summary](screenshots/summary.png)

---

## 👩‍💻 Author

**Bhuvana Yerraguntlapalli**
- GitHub: [@bhuvana2983](https://github.com/bhuvana2983)
- LinkedIn: [bhuvana-yerraguntlapalli](https://linkedin.com/in/bhuvana-yerraguntlapalli)

Then push:
bashgit add .
git commit -m "Add README"
git push
