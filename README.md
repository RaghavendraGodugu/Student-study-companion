# 🎓 Premium Study Companion

A sophisticated, highly interactive, and visually stunning AI-powered study companion designed to help students organize their learning, track progress, and stay productive. Built to deliver a "SaaS-like" premium experience, the application features a dynamic dark/light mode UI, smooth animations, and intelligent data visualization.

---

## 🌟 Comprehensive Feature List

### 1. 📊 Intelligent Dashboard
The nerve center of your study experience:
- **Real-Time Statistics:** Instantly view Total Tasks, Completed Tasks, Pending Tasks, and Overdue Tasks via styled, animated stat cards.
- **Weekly Activity Chart:** A beautifully rendered bar chart (using Recharts) that visualizes your focus time and study hours throughout the week.
- **Task Completion Rate:** A circular progress ring giving you a quick numeric and visual indicator of your productivity.
- **AI Study Insights:** A dedicated intelligence panel that provides actionable, auto-generated suggestions to improve your learning habits based on your recent activity.

### 2. 📚 Subject & Course Management
Organize your curriculum efficiently:
- **Visual Subject Cards:** Each subject is represented by a glassmorphic card featuring custom icons, color-coordinated themes, and a visual progress ring.
- **Topics & Sub-Topics:** Break down large subjects into manageable topics (e.g., "Binary Trees" under "Computer Science").
- **Difficulty Tracking:** Assign difficulties (Easy, Medium, Hard) to individual topics to prioritize your time.
- **Status Indicators:** Track if a topic is "In Progress", "Completed", or "Needs Revision".

### 3. ✅ Advanced Task Tracking (Notion-Style)
Never miss a deadline with powerful task management:
- **Rich Task Information:** Tasks are linked directly to specific Subjects and Topics.
- **Priority Levels:** Color-coded priority tags (High, Medium, Low) and visual indicator lines make it easy to see what needs immediate attention.
- **Deadline Monitoring:** Overdue tasks are automatically flagged with warning indicators and red highlighting.
- **Interactive Toggles:** One-click animated checkbox toggles to mark tasks as complete, instantly updating overall progress.
- **Filtering & Views:** Seamlessly switch between Pending, Completed, and Overdue tasks.

### 4. 🔄 Smart Revision Planner
Optimize your memory retention:
- **Spaced Repetition Inspired:** Intelligently tracks what topics need to be revised and when.
- **Study Session Scheduling:** Plan out your revision timetable to ensure maximum retention before exams.

### 5. 🤖 AI Tools Suite
Leverage artificial intelligence to supercharge your learning:
- **AI Generation:** Automatically generate study plans, quizzes, and summaries for your specific topics.
- **Smart Assistance:** Get help breaking down complex "Hard" topics into simpler, digestible chunks based on your saved subjects.

### 6. 🎨 Premium UI/UX & Architecture
Designed to look and feel incredible:
- **Glassmorphism Design System:** Frosted glass panels, subtle gradients, and glowing accents.
- **Fluid Animations:** Powered by Framer Motion. Every page transition, list reordering, and modal opening is smoothly animated.
- **App Layout:** A clean, collapsible navigation sidebar and a global "Spotlight" search bar to quickly find any task or subject.
- **Fully Responsive:** Beautifully adapts to mobile, tablet, and desktop screens.

### 7. 🔒 Seamless Authentication & Offline Resilience
Robust login flows with built-in fallbacks:
- **Firebase Integration:** Supports Email/Password, Google OAuth, GitHub OAuth, and Phone Number (OTP via ReCaptcha) authentication.
- **Offline / Local Storage Fallback:** **No API Keys? No Problem!** If Firebase is not configured, the app will automatically mock the authentication process and seamlessly save your "user session" and all your study data (topics, tasks, subjects) directly to your browser's `localStorage`. You can use the app fully offline!

---

## 🛠️ Technology Stack

- **Core:** React 18, Vite
- **Styling:** Tailwind CSS (with advanced custom gradient utility classes)
- **Animations:** Framer Motion
- **Icons & UI Graphics:** Lucide React
- **Data Visualization:** Recharts
- **Backend Services:** Firebase Auth (Optional)
- **State Management:** React Context API + LocalStorage 

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd "Study_Companion"
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```

### 🔑 Environment Variables (For Live Backend)

Out-of-the-box, the application strictly uses `localStorage` to save your data and mock user accounts. This allows you to immediately start exploring the app.

If you wish to enable the live **Firebase Authentication** backend, create a `.env.local` file in the root of the project (`Study_Companion/`) and add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```
Once these keys are added, the application will automatically switch from local mock authentication to secure Firebase servers!

---

## 📂 Project Structure Overview

```text
Study_Companion/
├── src/
│   ├── assets/        # Static assets
│   ├── components/    # Modular UI elements (TaskCard, SubjectCard, AppLayout)
│   ├── config/        # Integration configurations (firebase.js)
│   ├── context/       # Global State (AuthContext.jsx, StudyContext.jsx)
│   ├── data/          # Mock data structures (mockData.js)
│   ├── hooks/         # Logic extractors (useTasks.js, useSubjects.js, useProgress.js)
│   ├── pages/         # Main Views (Dashboard.jsx, Login.jsx, Subjects.jsx, etc.)
│   ├── services/      # External service connectors (aiService.js)
│   ├── App.jsx        # Core Route declarations and layout wrappers
│   └── main.jsx       # DOM entry point
├── index.html         # Base HTML
├── vite.config.js     # Bundler config
└── package.json       # Dependencies
```
