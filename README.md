# CampusChief AI 🎓

### Your AI-Powered Student Chief of Staff

**Turn college information into clear, verified, and actionable plans.**

CampusChief AI is an intelligent student productivity workspace designed to help students stay organized and make better use of important academic and career information. It transforms college notices, internship announcements, scholarship details, and other student-related documents into structured insights, actionable tasks, and reviewable plans.

Instead of manually reading lengthy announcements and tracking every requirement, students can use CampusChief AI to extract key information, identify deadlines, understand requirements, and organize their next steps.

---

## ✨ Why CampusChief AI?

Students regularly receive important information through college notices, placement announcements, internship opportunities, and other updates. However, the information is often scattered, lengthy, and difficult to convert into an organized action plan.

CampusChief AI addresses this problem through an AI-assisted workflow that helps students:

- Understand important announcements faster.
- Extract relevant facts and requirements.
- Identify deadlines mentioned in source documents.
- Generate suggested tasks from the available information.
- Review and approve AI-generated recommendations.
- Keep track of personal priorities and activities.

**Our vision:** One intelligent workspace to help students turn information overload into organized action.

---

## 🚀 Core Features

### 1. AI-Powered Document Intelligence

Paste a college notice, internship announcement, scholarship update, or other student-related document into the AI Workspace.

CampusChief AI uses Gemini to analyze the submitted text and generate structured results.

- Document type identification
- Concise document summary
- Key information extraction
- Requirements identification
- Deadline extraction when explicitly present
- Supporting evidence for extracted facts
- Missing information and uncertainty detection

### 2. Four-Stage AI Analysis Workflow

The document analysis prompt follows four logical stages:

| Stage | Responsibility |
|---|---|
| Intake | Identify the document type and purpose |
| Analysis | Extract facts, requirements, and deadlines |
| Planning | Generate relevant suggested tasks |
| Verification | Check extracted information against the source |

The workflow emphasizes source-grounded extraction and avoids intentionally inventing missing deadlines or unrelated requirements.

### 3. Intelligent Task Management

Turn proposed actions into manageable tasks.

- Create tasks manually.
- Track pending and completed tasks.
- View task priorities.
- Monitor upcoming deadlines where available.
- Update task status.
- Delete tasks when no longer needed.

### 4. Human-in-the-Loop Approval Center

AI-generated suggestions should not automatically become personal commitments.

CampusChief AI includes an approval workflow where students can review proposed tasks before adding them to their task list.

- Review proposed tasks.
- Approve useful recommendations.
- Reject irrelevant suggestions.
- Keep control over the final action plan.

### 5. Student Productivity Dashboard

The overview dashboard provides a snapshot of the student's workspace.

- Total tasks
- Pending tasks
- Completed tasks
- Tasks awaiting approval
- Personal priorities
- Recent activity history

### 6. Sample Demonstration Mode

Explore the application without requiring a successful live AI response.

The sample announcement demonstrates the document-analysis experience, including extracted facts, supporting evidence, proposed tasks, and uncertainties.

This makes it easier to understand the workflow when the AI service is unavailable.

---

## 🧠 How It Works

```mermaid
flowchart TD
    A["Student submits a document"] --> B["AI Workspace"]
    B --> C["Intake: Identify document"]
    C --> D["Analysis: Extract information"]
    D --> E["Planning: Suggest tasks"]
    E --> F["Verification: Review evidence"]
    F --> G["Structured analysis"]
    G --> H["Student reviews proposals"]
    H --> I{"Approve task?"}
    I -->|Yes| J["Add to My Tasks"]
    I -->|No| K["Reject proposal"]
    J --> L["Track progress"]
```

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 13 | React framework and application routing |
| React 18 | Interactive user interface |
| TypeScript | Type-safe application development |
| Tailwind CSS | Responsive styling |
| Gemini API | AI-powered document analysis |
| Lucide React | Interface icons |
| Browser LocalStorage | Local persistence for tasks, approvals, and activity |
| Next.js Route Handlers | Server-side API integration |

---

## 🏗️ Project Structure

```text
campuschief-ai/
│
├── public/
│
├── src/
│   └── app/
│       ├── api/
│       │   └── analyze/
│       │       └── route.ts
│       │
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
│
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
│
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run CampusChief AI locally.

### Prerequisites

Make sure you have:

- Node.js installed
- npm installed
- A Gemini API key for live AI analysis

### 1. Clone the repository

```bash
git clone https://github.com/Muskankr/campuschief-ai.git
```

### 2. Navigate into the project

```bash
cd campuschief-ai
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a file named `.env.local` in the project root.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder with your own API key.

**Important:** Never commit `.env.local` or expose your API key in frontend code or public repositories.

### 5. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

You can now explore CampusChief AI locally.

### 6. Build for production

```bash
npm run build
```

Start the production server with:

```bash
npm run start
```

---

## 🔐 AI Integration & Responsible Design

CampusChief AI uses a server-side Next.js API route to communicate with Gemini.

The document analysis endpoint:

```text
POST /api/analyze
```

The endpoint:

- Accepts document text.
- Validates the submitted input.
- Reads the Gemini API key from server-side environment variables.
- Requests structured JSON analysis.
- Checks the returned response structure.
- Returns analysis results to the frontend.

### Responsible AI Principles

CampusChief AI is designed around a few important principles:

- **Evidence-based extraction:** Extracted facts should include supporting source text.
- **No invented deadlines:** Missing deadlines should remain unspecified.
- **Transparent uncertainty:** Information that cannot be established should be flagged for review.
- **Human oversight:** Students decide which suggested tasks become actual tasks.
- **Secure configuration:** API credentials remain server-side.

AI-generated information should always be reviewed against the original announcement before a student acts on it.

---

## 💾 Data & Persistence

The current application uses browser LocalStorage for:

- Student tasks
- Pending approval items
- Activity history

This provides persistence in the same browser on the same device.

The current implementation does not include a cloud database, multi-user authentication, or cross-device synchronization.

---

## 🖥️ Application Workspace

The application is organized into six main workspace sections:

| Section | Purpose |
|---|---|
| Overview | Student productivity dashboard |
| AI Workspace | Document analysis and action-plan generation |
| My Tasks | Manage personal tasks |
| Opportunities | Dedicated student opportunity workspace |
| Approval Center | Review AI-proposed tasks |
| Activity History | Review recent workspace actions |

---

## 🔮 Future Roadmap

CampusChief AI can be extended into a more comprehensive student productivity platform.

Potential improvements include:

- PDF and image-based notice extraction.
- Calendar integration and deadline reminders.
- Student profiles and secure authentication.
- Cloud-based task synchronization.
- Personalized opportunity recommendations.
- Scholarship and internship tracking.
- Email and announcement integrations.
- Improved source verification and confidence calibration.
- More advanced agent orchestration.

These are planned enhancements, not claims about currently implemented functionality.

---

## 🎯 Who Is It For?

CampusChief AI is designed for:

- College and university students.
- Students tracking internships and placement opportunities.
- Students managing academic announcements.
- Students organizing scholarship requirements.
- Anyone who wants to turn unstructured information into actionable tasks.

---

## 🧪 Current Project Scope

CampusChief AI is an actively developed prototype.

| Area | Current implementation |
|---|---|
| Student dashboard | Implemented |
| Document analysis interface | Implemented |
| Gemini API integration | Implemented |
| Sample demonstration | Implemented |
| Suggested task generation | Implemented |
| Human approval workflow | Implemented |
| Task management | Implemented |
| Local browser persistence | Implemented |
| Cloud database and authentication | Not implemented |
| PDF/image document upload | Future enhancement |

Live AI analysis depends on valid Gemini credentials, supported model availability, and API service availability. Sample demonstration mode is available independently.

---

## 🤝 Contributing

Contributions, ideas, and feedback are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your implementation.
5. Submit a pull request with a clear description.

---

## 👩‍💻 Project

**CampusChief AI — Your Personal Student Chief of Staff**

Built with the goal of making student life more organized, informed, and productive.

- **GitHub Repository:** https://github.com/Muskankr/campuschief-ai

---

<p align="center">
  <b>Less information overload. More meaningful action.</b>
  <br/>
  Built for students, powered by AI. 🎓
</p>
