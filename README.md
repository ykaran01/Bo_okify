# Bookify

Bookify is a full-stack book management and discovery platform built with the MERN stack. It includes authentication, book management, cart functionality, caching with Redis, background processing, and an AI-powered RAG system for intelligent book-related queries.

## Features

* User authentication and authorization
* Browse and search books
* Category-based book browsing
* Book details and descriptions
* Shopping cart functionality
* Admin book management
* Redis caching for improved API performance
* Background job processing with BullMQ
* AI-powered book recommendations and question answering
* RAG (Retrieval-Augmented Generation) pipeline
* Vector embeddings for semantic book search
* MongoDB Atlas Vector Search
* Docker support
* Responsive React UI
* RESTful backend APIs

## Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Redux Toolkit
* Shadcn UI
* Lucide React

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt
* REST APIs

### AI / RAG

* Hugging Face
* BGE Small English Embeddings
* Vector Search
* Retrieval-Augmented Generation (RAG)

### Caching & Background Jobs

* Redis
* BullMQ
* Redis-based caching
* Background embedding generation

### DevOps

* Docker
* Docker Compose
* Git & GitHub

---

## Architecture

```text
                         ┌──────────────────┐
                         │      Client      │
                         │  React + Vite    │
                         └────────┬─────────┘
                                  │
                                  │ HTTP / REST
                                  ▼
                         ┌──────────────────┐
                         │    Express API   │
                         │     Node.js      │
                         └───────┬──────────┘
                                 │
                  ┌──────────────┼──────────────┐
                  │              │              │
                  ▼              ▼              ▼
           ┌────────────┐ ┌────────────┐ ┌────────────┐
           │  MongoDB   │ │   Redis    │ │   BullMQ   │
           │   Database │ │   Cache    │ │    Queue   │
           └────────────┘ └────────────┘ └──────┬─────┘
                                                │
                                                ▼
                                      ┌──────────────────┐
                                      │ Embedding Worker │
                                      │  Hugging Face    │
                                      └────────┬─────────┘
                                               │
                                               ▼
                                      ┌──────────────────┐
                                      │   Vector Search  │
                                      │ MongoDB Atlas    │
                                      └──────────────────┘
```

## RAG Pipeline

Bookify uses Retrieval-Augmented Generation to provide answers based on the available book data.

The pipeline works approximately like this:

```text
Admin adds book
      │
      ▼
Book stored in MongoDB
      │
      ▼
Job added to BullMQ
      │
      ▼
Background worker processes job
      │
      ▼
Book information converted into embeddings
      │
      ▼
Embedding stored with book
      │
      ▼
User asks a question
      │
      ▼
Question converted into embedding
      │
      ▼
MongoDB Vector Search
      │
      ▼
Relevant books retrieved
      │
      ▼
Retrieved context passed to AI model
      │
      ▼
Final answer
```

## Caching

Redis is used to cache frequently requested data and reduce unnecessary database queries.

Example flow:

```text
Client Request
      │
      ▼
Check Redis Cache
      │
 ┌────┴─────┐
 │          │
Hit        Miss
 │          │
 ▼          ▼
Return    Query MongoDB
Data        │
            ▼
       Store in Redis
            │
            ▼
       Return Response
```

This helps reduce database load and improves response times for frequently accessed resources.

## Background Processing

Book embeddings are generated asynchronously using BullMQ.

Instead of generating embeddings during the API request itself:

```text
API Request
    │
    ▼
Save Book
    │
    ▼
Add Job to Queue
    │
    ▼
Return Response
```

The worker processes the job separately:

```text
BullMQ Queue
     │
     ▼
Worker
     │
     ▼
Generate Embedding
     │
     ▼
Store Embedding
```

This prevents expensive embedding operations from blocking the main API request.

## Project Structure

```text
Bookify/
│
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── workers/
│   │   └── ...
│   │
│   ├── Dockerfile
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── Redux/
│   │   └── ...
│   │
│   ├── Dockerfile
│   ├── package.json
│   └── package-lock.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Environment Variables

Create a `.env` file for the backend.

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_random_secret_at_least_32_bytes
FRONTEND_URL=http://localhost:5173
ADMIN_EMAIL=your_email_sender_address
PASS=your_email_app_password
```

For the frontend, create the required environment variables according to your Vite configuration.

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

> Never commit your actual `.env` files or API keys to GitHub.

Authentication uses a JWT in an HttpOnly cookie. Create a random `JWT_SECRET` of at least 32 bytes before starting the backend. New accounts have the `user` role; to grant admin access, promote the intended account directly in MongoDB after signup:

```javascript
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

Admin access is assigned in the database rather than from an unverified signup email.

## Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/your-username/Bookify.git

cd Bookify
```

### 2. Install backend dependencies

```bash
cd Backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../Frontend
npm install
```

### 4. Configure environment variables

Create the required `.env` files and add your MongoDB, Redis, JWT, and Hugging Face configuration.

### 5. Start the backend

```bash
cd Backend
npm run dev
```

### 6. Start the frontend

```bash
cd Frontend
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

## Running with Docker

Bookify also supports Docker and Docker Compose.

From the project root:

```bash
docker compose up --build
```

To run containers in detached mode:

```bash
docker compose up -d --build
```

To stop the containers:

```bash
docker compose down
```

To view running containers:

```bash
docker ps
```

## Docker Architecture

```text
                  Docker Compose
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
    Frontend        Backend        Redis
    Container       Container      Container
        │              │              │
        │              └──────┬───────┘
        │                     │
        │                     ▼
        │                 BullMQ
        │                     │
        │                     ▼
        │                  Worker
        │
        └──────────────► Browser
```

MongoDB can be hosted using MongoDB Atlas or another MongoDB deployment.

## API Overview

The backend follows a RESTful API architecture.

Typical API categories include:

```text
/api/auth
/api/books
/api/categories
/api/cart
/api/admin
/api/...
```

The exact endpoints depend on the current backend implementation.

## Security

Bookify follows several basic security practices:

* Password hashing using bcrypt
* JWT-based authentication
* Protected API routes
* Environment variables for secrets
* Redis-based caching
* Input validation
* Authentication middleware
* Secrets excluded from Git using `.gitignore`

## Performance

Redis caching is used to avoid repeated database queries for frequently requested resources.

BullMQ moves computationally expensive background tasks away from the request-response cycle.

Vector search allows semantic retrieval rather than relying only on exact keyword matching.

## Future Improvements

Possible improvements include:

* Advanced recommendation algorithms
* Improved semantic search
* Personalized recommendations
* More sophisticated RAG pipelines
* Streaming AI responses
* Rate limiting
* API analytics
* Automated testing




## License

This project is intended for educational and portfolio purposes.

---

## Author

**Karan Kumar Yadav**

Computer Science Student

GitHub: `https://github.com/ykaran01`

---

## ⭐ Project Highlights

Bookify demonstrates practical implementation of:

* Full-stack MERN development
* REST API design
* Authentication
* Redux state management
* Redis caching
* Background job processing
* BullMQ
* Docker containerization
* Vector embeddings
* MongoDB Vector Search
* Retrieval-Augmented Generation
* AI-powered applications
