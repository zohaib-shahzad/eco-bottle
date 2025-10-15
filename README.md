# EcoBottle 🌿

A full-stack e-commerce platform for eco-friendly water bottles, built with modern technologies and best practices. Features include responsive design, A/B testing, caching, load balancing, and comprehensive admin capabilities.

## 🚀 Features

- **Frontend**:
  - Responsive landing page with parallax scrolling and animations
  - Dynamic product catalog with real-time updates
  - User authentication (login/register)
  - Admin dashboard for product management
  - Newsletter subscription
  - Framer Motion animations
  
- **Backend**:
  - RESTful API with Node.js and Express
  ## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/)
- [MongoDB](https://www.mongodb.com/try/download/community) (if running locally)
- [Redis](https://redis.io/download) (if running locally)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/eco-bottle.git
   cd eco-bottle
   ```

2. **Set up environment variables**
   
   Create `.env` files in both client and server directories:

   Server (.env):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/eco-bottle
   REDIS_URL=redis://localhost:6379
   JWT_SECRET=your_jwt_secret
   ```

   Client (.env):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Install dependencies**

   For the client:
   ```bash
   cd client
   npm install
   ```

   For the server:
   ```bash
   cd server
   npm install
   ```

4. **Run with Docker (Recommended)**
   ```bash
   docker-compose up --build
   ```

   This will start all services including:
   - Frontend (React)
   - Backend (Node.js)
   - MongoDB
   - Redis
   - NGINX load balancer
   - Prometheus

5. **Run locally (Alternative)**

   Start the backend:
   ```bash
   cd server
   npm run dev
   ```

   Start the frontend:
   ```bash
   cd client
   npm run dev
   ```

## 📁 Project Structure

```
eco-bottle/
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   └── hooks/        # Custom hooks
│   └── ...
├── server/                # Node.js backend
│   ├── src/
│   │   ├── controllers/  # Route controllers
│   │   ├── models/       # Database models
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Custom middleware
│   │   └── config/       # Configuration files
│   └── ...
├── nginx/                 # NGINX configuration
├── docker-compose.yml     # Docker composition
└── prometheus.yml        # Prometheus configuration
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get specific product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Newsletter
- `POST /api/newsletter/subscribe` - Subscribe to newsletter

## 🧪 Running Tests

1. **Load Testing**
   ```bash
   cd load-test
   k6 run stress-test.yml
   ```

## 📈 Monitoring

- Access Prometheus metrics at: `http://localhost:9090`
- Backend metrics available at: `http://localhost:5000/metrics`

## 🔐 Security Features

- JWT authentication
- Rate limiting
- Input validation
- XSS protection
- CORS configuration
- Secure password hashing

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Support

For support, email support@ecobottle.com or open an issue in the repository. and role-based access control
  - MongoDB database integration
  - Redis caching for improved performance
  - Rate limiting for API protection
  
- **Infrastructure**:
  - Docker containerization
  - NGINX load balancing
  - Prometheus monitoring
  - Load testing capabilities
- Newsletter subscription
- Admin dashboard for product management
- Load balanced with Nginx
- Monitoring with Prometheus
- Load testing with Artillery

## 🛠 Tech Stack

- Frontend: React + Vite, Tailwind CSS, Framer Motion
- Backend: Node.js, Express
- Database: MongoDB
- Caching: Redis
- Deployment: Docker
- Load Testing: Artillery
- Monitoring: Prometheus

## 🏃‍♂️ Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js (for local development)
- MongoDB (for local development)
- Redis (for local development)

### Development Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd eco-bottle
   ```

2. Copy environment files:
   ```bash
   cp .env.example .env
   ```

3. Install dependencies:
   ```bash
   # Install frontend dependencies
   cd client
   npm install

   # Install backend dependencies
   cd ../server
   npm install
   ```

4. Run the development servers:
   ```bash
   # Start the frontend (in client directory)
   npm run dev

   # Start the backend (in server directory)
   npm run dev
   ```

### Docker Deployment

1. Build and run all services:
   ```bash
   docker-compose up --build
   ```

2. Access the application:
   - Frontend: http://localhost
   - Backend API: http://localhost:5000
   - Prometheus: http://localhost:9090

## 📊 Load Testing

Run the Artillery load tests:

```bash
cd load-test
artillery run stress-test.yml
```

The test simulates:
- Gradual ramp-up from 5 to 50 users over 1 minute
- Sustained load of 50 users for 2 minutes
- Spike test ramping up to 100 users

## 📈 Scaling Strategy

### Current Implementation
- Redis caching for products
- Load balancing with Nginx
- Container orchestration with Docker Compose
- Monitoring with Prometheus

### Scaling to 100k+ Users
1. Horizontal Scaling
   - Deploy multiple backend instances
   - Use Kubernetes for container orchestration
   - Implement sticky sessions

2. Database Scaling
   - MongoDB sharding
   - Read replicas for scaling reads
   - Indexes optimization

3. Caching Strategy
   - Redis cluster
   - Multi-layer caching
   - CDN for static assets

4. Load Balancing
   - Geographic distribution
   - Rate limiting
   - Circuit breakers

## 📜 License

This project is licensed under the MIT License.