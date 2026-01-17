# Node Cyber - Mock Users API

A simple Node.js Express API that returns mock user data.

## Installation

```bash
npm install
```

## Usage

Start the server:

```bash
npm start
```

Or run in development mode with auto-reload:

```bash
npm run dev
```

## API Endpoints

### GET /
Health check endpoint.

### POST /users
Returns a list of mock users.

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": 1,
      "name": "Elena Rodriguez",
      "profilePicture": "https://randomuser.me/api/portraits/women/44.jpg",
      "job": "Senior Software Engineer",
      "description": "Full-stack developer with 8 years of experience..."
    }
  ]
}
```

## Testing

```bash
curl -X POST http://localhost:3000/users
```
