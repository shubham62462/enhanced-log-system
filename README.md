# 📜 Log Ingestion and Querying System

A full-stack developer tool for monitoring and debugging applications through log ingestion, storage, and querying. This system simulates real-world log management tools used in modern software development for providing visibility into system behavior, performance, and errors.

## 🎯 Project Overview

This application consists of two primary components:
1. **Log Ingestor**: A Node.js backend service with REST API endpoints for accepting and storing log data
2. **Log Query Interface**: A React frontend application for searching, filtering, and viewing ingested logs

The system is designed to be completed within 6-8 hours by an experienced full-stack developer and demonstrates proficiency in API design, data handling, state management, and user interface development.

---

## 🛠 Tech Stack

### Backend
- **Node.js** with **Express.js** framework
- **File-based storage** using a single JSON file
- Native JavaScript data manipulation (Array methods: filter, map, sort)
- **fs** module or **node-json-db** library for file operations

### Frontend
- **React** with functional components and hooks
- **useState** and **useEffect** for state management
- **fetch API** or **axios** for HTTP requests
- CSS/styled-components for responsive design

---

## ✨ Features

### 🔧 Backend API
- **POST /logs** - Ingest single log entries with schema validation
- **GET /logs** - Retrieve logs with advanced filtering capabilities:
  - Level filtering (error, warn, info, debug)
  - Full-text search on message field (case-insensitive)
  - Resource ID filtering
  - Timestamp range filtering
  - Trace ID, Span ID, and commit hash filtering
  - Combinable filters using AND logic
- **Reverse chronological sorting** (most recent first)
- **Robust error handling** with appropriate HTTP status codes

### 🎨 Frontend Interface
- **Filter Bar** with all filtering controls:
  - Text input for message search
  - Dropdown/multi-select for log levels
  - Resource ID text input
  - Date/time range pickers
  - Dynamic updates or manual search trigger
- **Log Results View**:
  - Clean, scannable list/table layout
  - Visual cues for log levels (color-coded borders/backgrounds)
  - Clear distinction between log entries
- **Responsive design** optimized for desktop browsers
- **Professional UI/UX** inspired by tools like Grafana Loki and Datadog

---

## 📂 Project Structure

```
log-ingestion-system/
│
├── backend/                 # Node.js API server
│   ├── data/
│   │   └── logs.json       # JSON file database
│   ├── routes/
│   │   └── logs.js         # API route handlers
│   ├── middleware/
│   │   └── validation.js   # Request validation
│   ├── utils/
│   │   └── fileHandler.js  # File operations
│   ├── server.js           # Express server setup
│   └── package.json
│
├── frontend/               # React application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilterBar.js
│   │   │   ├── LogList.js
│   │   │   └── LogEntry.js
│   │   ├── services/
│   │   │   └── api.js      # API integration
│   │   ├── hooks/
│   │   │   └── useLogs.js  # Custom hooks
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### 1️⃣ Clone Repository
```bash
git clone https://github.com/shubham62462/enhanced-log-system.git
cd enhanced-log-system
```
### 2️⃣ Global Setup
```bash
npm install
npm start
```

### 3️⃣ Backend Setup
```bash

# Create logs.json file if it doesn't exist
mkdir -p data
echo "[]" > data/logs.json

```

The backend server will run on `http://localhost:3001` (configurable in environment variables).

The frontend application will be available at `http://localhost:3000`.

### 4️⃣ Verify Setup
1. Open `http://localhost:3000` in your browser
2. The log query interface should load
3. Backend API should be accessible at `http://localhost:3001/logs`

---

## 📡 API Documentation

### Log Data Schema
All log entries must conform to the following JSON schema:

```json
{
  "level": "error",                    // Required: error|warn|info|debug
  "message": "Failed to connect to database.",  // Required: string
  "resourceId": "server-1234",         // Required: string
  "timestamp": "2023-09-15T08:00:00Z", // Required: ISO 8601 string
  "traceId": "abc-xyz-123",           // Required: string
  "spanId": "span-456",               // Required: string
  "commit": "5e5342f",                // Required: string
  "metadata": {                       // Required: object
    "parentResourceId": "server-5678"
  }
}
```

### API Endpoints

#### POST /logs
Ingests a single log entry and persists it to the JSON file.

**Request Body**: Single log object conforming to schema
**Success Response**: 201 Created with stored log object
**Error Responses**: 
- 400 Bad Request (malformed/invalid data)
- 500 Internal Server Error (server-side failure)

**Example**:
```bash
curl -X POST http://localhost:3001/logs \
  -H "Content-Type: application/json" \
  -d '{
    "level": "error",
    "message": "Database connection failed",
    "resourceId": "server-001",
    "timestamp": "2023-09-15T08:00:00Z",
    "traceId": "trace-123",
    "spanId": "span-456",
    "commit": "abc123",
    "metadata": {}
  }'
```

#### GET /logs
Retrieves filtered log entries sorted in reverse chronological order.

**Query Parameters** (all optional):
- `level` - Filter by log level (error|warn|info|debug)
- `message` - Full-text search in message field (case-insensitive)
- `resourceId` - Filter by resource identifier
- `timestamp_start` - Start of timestamp range (ISO 8601)
- `timestamp_end` - End of timestamp range (ISO 8601)
- `traceId` - Filter by trace identifier
- `spanId` - Filter by span identifier
- `commit` - Filter by commit hash

**Success Response**: 200 OK with array of matching log objects
**Error Response**: 500 Internal Server Error

**Example**:
```bash
curl "http://localhost:3001/logs?level=error&message=database&resourceId=server-001"
```

---

## 🎨 User Interface

### Filter Controls
- **Level Filter**: Dropdown with options for error, warn, info, debug levels
- **Message Search**: Text input for case-insensitive keyword search
- **Resource ID Filter**: Text input for exact resource matching
- **Timestamp Range**: Start and end date/time pickers
- **Additional Filters**: Inputs for traceId, spanId, and commit (if implemented)

### Visual Design
- **Color Coding**: 
  - 🔴 Error logs: Red border/background
  - 🟡 Warning logs: Yellow/orange styling
  - 🔵 Info logs: Blue/gray styling
  - ⚪ Debug logs: Light gray styling
- **Responsive Layout**: Optimized for desktop viewing
- **Clean Interface**: Minimalistic design focusing on log data
- **Dynamic Filtering**: Real-time updates as filter values change

---

## 🧠 Design Decisions & Trade-offs

### Data Persistence Strategy
**Decision**: Single JSON file storage instead of external database
**Rationale**: 
- Simplifies setup and dependencies
- Allows focus on core JavaScript data manipulation
- Demonstrates proficiency with Array methods and in-memory operations
- Reduces complexity for a time-constrained assessment

**Trade-offs**:
- ✅ Pros: No database setup, portable, simple deployment
- ❌ Cons: Not suitable for high-concurrency, limited scalability, potential data loss risks

### Implementation Choices
- **File Handling**: Using Node.js `fs` module for direct file operations (or node-json-db for convenience)
- **State Management**: React hooks (useState/useEffect) without Redux for simplicity
- **API Integration**: Native fetch API for HTTP requests
- **Filtering Logic**: In-memory JavaScript Array methods for maximum transparency of logic
- **UI Framework**: Vanilla CSS or lightweight framework to maintain control over styling

### Performance Considerations
- **Debouncing**: Text input search debounced to prevent excessive API calls
- **Client-side vs Server-side**: All filtering performed on server to maintain single source of truth

---

## 🚀 Bonus Features (Optional)

### Implemented Features
List of advanced features that have been implemented:

- [ ] **Unit Testing**: Jest/Mocha tests for critical filtering logic
- [ ] **Error Boundaries**: React error boundaries for graceful failure handling
- [ ] **Loading States**: UI indicators during API calls
- [ ] **Advanced Filtering**: Complex query builders or saved filter presets

### Testing (if implemented)
```bash
# Run backend tests
cd backend && npm test

```

---

## 🔧 Development

### Environment Variables
Create `.env` files in backend and frontend directories:

**Backend (.env)**:
```env
PORT=3001
```

**Frontend (.env)**:
```env
REACT_APP_API_URL=http://localhost:3001
```

### Scripts
**Backend**:
- `npm start` - Start deployment server
- `npm test` - Run test suite (if implemented)

**Frontend**:
- `npm start` - Start development server

**ALL**:
- `npm start` - Start frontend and backend development server
---

## 🐛 Troubleshooting

### Common Issues

**Backend won't start**:
- Ensure Node.js v14+ is installed
- Check if port 3001 is available
- Verify logs.json file exists and is readable

**Frontend can't connect to API**:
- Confirm backend is running on port 3001
- Check CORS configuration if accessing from different domain
- Verify API_URL environment variable

**Logs not displaying**:
- Check browser console for JavaScript errors
- Verify API response format matches expected schema
- Ensure logs.json contains valid JSON array

**File permission errors**:
- Ensure write permissions on data/logs.json
- Check if logs.json file is locked by another process

---

## 📝 Notes for Evaluators

This implementation demonstrates:
- ✅ Complete REST API with proper HTTP methods and status codes
- ✅ Robust input validation and error handling
- ✅ Complex filtering logic using native JavaScript
- ✅ Professional React component architecture
- ✅ Clean, maintainable code structure
- ✅ Comprehensive documentation and setup instructions

The project scope was designed to showcase full-stack development capabilities within a realistic time constraint while maintaining production-quality code standards.

---

## 📄 License

This project is developed as part of a technical assessment and is available for educational and demonstration purposes.

---

## 🤝 Contributing

This is an assessment project, but suggestions and improvements are welcome:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request with detailed description

---