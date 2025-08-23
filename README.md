# ResumeRadar

ResumeRadar is a React-based chat application designed to assist hiring teams with candidate resume analysis through an AI chatbot interface powered by n8n workflow automation.

## Features
- Chat with an AI bot about candidate resumes using Gemini 2.5 Flash API
- Upload candidate PDF resumes for analysis and storage in MongoDB Atlas
- Resume summarization and candidate evaluation capabilities
- Follow-up question capabilities for deeper candidate assessment
- Persistent chat history stored in local storage
- Session-based resume storage and retrieval for hiring workflows

## Architecture
- **Frontend**: React application with Tailwind CSS
- **Backend**: n8n workflow automation platform
- **Database**: MongoDB Atlas for resume storage
- **AI Integration**: Gemini 2.5 Flash API for resume analysis and chat responses
- **File Storage**: PDF resumes stored with session-based organization

## Getting Started

### Prerequisites
- Node.js
- npm
- Docker (for n8n backend)
- MongoDB Atlas account
- Google Cloud account with Gemini API access

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd resumebot
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```

### Backend Setup (n8n)
1. Navigate to the n8n directory:
   ```bash
   cd n8n-docker
   ```
2. Update the docker-compose.yaml with your MongoDB Atlas connection string and Gemini API key
3. Start the n8n backend:
   ```bash
   docker-compose up
   ```
4. Access n8n dashboard at: http://localhost:5678

### Configuration
- Set up MongoDB Atlas connection in n8n workflows
- Configure Gemini 2.5 Flash API credentials
- Ensure proper sessionId handling for resume storage and retrieval

### Running the Application
To start the frontend application in development mode:
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Building for Production
To build the app for production:
```bash
npm run build
```

### File Uploads
Hiring teams can upload candidate resumes in PDF format, which are:
- Stored in MongoDB Atlas with session-based organization
- Processed by Gemini 2.5 Flash API for candidate summarization and evaluation
- Used for context-aware follow-up questions during candidate assessment

## API Endpoints
- `POST /webhook/get-chat` - Handle chat messages with session context
- `POST /webhook/upload-pdf` - Process PDF uploads and store in MongoDB

## Contributing
Contributions are welcome! Please open an issue or submit a pull request.

## License
This project is licensed under the MIT License.
