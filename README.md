# Legal Document Search Portal - Backend

## Project Overview

A TypeScript-based Express.js backend that provides search and summarization capabilities for legal documents. The system uses 3 hardcoded mock documents to simulate document retrieval and AI-powered summarization without requiring a database or authentication.

## Tech Stack

- **Node.js** with **Express.js**
- **TypeScript**
- **Zod** (validation)
- **Docker** (containerization)

## Backend Overview

### Endpoints

- **POST /api/generate** - Generate document summaries based on search query
- **GET /api/search** - Search documents by query string
- **GET /api/documents** - Retrieve all available documents

### Features

- Zod schema validation middleware
- Mock document storage (3 legal documents)
- Structured error handling
- Type-safe API responses

## How to Run

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

### Docker

```bash
# Build image
docker build -t legal-doc-backend .

# Run container
docker run -p 5070:3000 legal-doc-backend
```

## Example Request/Response

### POST /api/generate

**Request:**

```json
{
	"query": "lease"
}
```

**Response:**

```json
{
	"summary": "Based on the lease agreement document, key terms include rental period, payment obligations, and property maintenance responsibilities..."
}
```

### GET /api/search?q=lease

**Response:**

```json
{
	"documents": [
		{
			"id": "doc-1",
			"title": "Commercial Lease Agreement",
			"content": "..."
		}
	]
}
```
