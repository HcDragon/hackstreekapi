# FocusAI Backend

RESTful API for the FocusAI generative music application.

## Features

- **Music Generation**: AI-powered ambient music generation based on mood and prompts
- **Track Management**: CRUD operations for generated tracks
- **Real-time Progress**: Track generation progress updates
- **File Storage**: Audio file storage and retrieval
- **Validation**: Request validation and error handling

## API Endpoints

### Music Generation
```
POST /api/music/generate
```
Generate a new music track based on mood and/or prompt.

**Request Body:**
```json
{
  "prompt": "Gentle rain sounds with soft piano melodies",
  "mood": "focus",
  "sessionLength": 25
}
```

**Response:**
```json
{
  "success": true,
  "trackId": "uuid",
  "message": "Music generation started",
  "estimatedTime": "2-3 minutes"
}
```

### Track Management
```
GET /api/music/tracks          # Get all tracks
GET /api/music/tracks/:id      # Get specific track
DELETE /api/music/tracks/:id   # Delete track
GET /api/music/tracks/:id/download # Download track
```

### Health Check
```
GET /api/health
```

## Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Start production server:
```bash
npm start
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development
```

## Project Structure

```
backend/
├── src/
│   ├── controllers/     # Request handlers
│   ├── routes/         # API routes
│   ├── middleware/     # Custom middleware
│   ├── utils/          # Utility functions
│   └── server.js       # Main server file
├── storage/            # Generated audio files
├── package.json
└── README.md
```

## Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **UUID** - Unique ID generation
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

## Development

The backend simulates AI music generation with realistic progress updates and timing. In production, this would integrate with actual AI music generation services or libraries.

## API Usage Examples

### Generate Music
```javascript
const response = await fetch('http://localhost:5000/api/music/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: 'Calming ocean waves for meditation',
    mood: 'calm',
    sessionLength: 30
  })
});
```

### Get All Tracks
```javascript
const response = await fetch('http://localhost:5000/api/music/tracks');
const data = await response.json();
```

The backend is ready for integration with the React frontend and can be extended with database storage, user authentication, and actual AI music generation services.