# ResumeRadar

**ResumeRadar** is a React-based chat application designed to assist hiring teams with candidate resume analysis through an AI-powered chatbot interface, integrated with **n8n workflow automation**.

---

## Features

* **AI Chatbot for Resume Analysis:** Chat with an AI bot powered by Gemini 2.5 Flash API about candidate resumes.
* **PDF Resume Uploads:** Upload candidate resumes in PDF format for analysis and storage in MongoDB Atlas.
* **Resume Summarization & Evaluation:** Automatically summarize resumes and provide candidate evaluation insights.
* **Follow-up Questions:** Ask context-aware follow-up questions for deeper candidate assessment.
* **Persistent Chat History:** Chat history is stored in local storage for continuity.
* **Session-based Resume Storage:** Organize and retrieve resumes per session for structured hiring workflows.

---

## Architecture

* **Frontend:** React with Tailwind CSS
* **Backend:** n8n workflow automation platform
* **Database:** MongoDB Atlas for PDF storage and session management
* **AI Integration:** Gemini 2.5 Flash API for resume analysis and chat responses
* **File Storage:** PDF resumes stored with session-based organization

---

## Getting Started

### Prerequisites

* Node.js (v18+)
* npm
* Docker (for n8n backend)
* MongoDB Atlas account
* Google Cloud account with Gemini API access

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd resumebot
   ```

2. **Install frontend dependencies:**

   ```bash
   npm install
   ```

3. **Backend Setup (n8n):**

   ```bash
   cd n8n-docker
   ```

   * Update `docker-compose.yaml` with your MongoDB Atlas connection string and Gemini API key.
   * Start the n8n backend:

   ```bash
   docker-compose up
   ```

   * Access the n8n dashboard at: [http://localhost:5678](http://localhost:5678)

---

### Configuration

* Set up MongoDB Atlas connection in n8n workflows
* Configure Gemini 2.5 Flash API credentials
* Ensure proper `sessionId` handling for resume storage and retrieval

---

### Running the Application

**Development Mode:**

```bash
npm start
```

* Open [http://localhost:3000](http://localhost:3000) in your browser.

**Production Build:**

```bash
npm run build
```

---

## File Uploads

* Upload PDFs are stored in **MongoDB Atlas** with **session-based organization**.
* Resumes are processed by **Gemini 2.5 Flash API** for summarization and evaluation.
* Follow-up questions during chat leverage the uploaded resumes for **context-aware assessment**.

---

## API Endpoints

* `POST /webhook/get-chat` — Handle chat messages with session context
* `POST /webhook/upload-pdf` — Process PDF uploads and store in MongoDB

---

## Contributing

Contributions are welcome!

* Open an issue for suggestions or bug reports
* Submit a pull request for improvements

---

## License

This project is licensed under the **MIT License**.
