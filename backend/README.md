# Teacher Curriculum Management System - Backend API

A comprehensive Node.js and Express backend API for managing educational curriculums, standards, and learning objectives.

## 🚀 Features

- **Curriculum Management**: Full CRUD operations for curriculums with hierarchical structure
- **Standards Management**: Educational standards with codes and mapping
- **MySQL Database**: Robust database with stored procedures and views
- **RESTful API**: Clean and consistent API endpoints
- **Validation**: Request validation using express-validator
- **Security**: Helmet, CORS, rate limiting, and input sanitization
- **Error Handling**: Comprehensive error handling and logging
- **Performance**: Compression, connection pooling, and optimized queries

## 📋 Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or pnpm

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   # Server Configuration
   PORT=3001
   NODE_ENV=development
   
   # Database Configuration
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=teacher_curriculum_db
   DB_CHARSET=utf8mb4
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRES_IN=24h
   
   # CORS Configuration
   CORS_ORIGIN=http://localhost:5173
   ```

4. **Set up the database**
   ```bash
   # Import the database schema
   mysql -u root -p < ../teacher_curriculum_db.sql
   ```

5. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

## 📁 Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration and connection
├── controllers/
│   ├── curriculumController.js  # Curriculum CRUD operations
│   └── standardsController.js   # Standards CRUD operations
├── middleware/
│   ├── errorHandler.js      # Error handling middleware
│   └── validation.js        # Request validation middleware
├── routes/
│   ├── curriculumRoutes.js  # Curriculum API routes
│   └── standardsRoutes.js   # Standards API routes
├── server.js                # Main application file
├── package.json             # Dependencies and scripts
├── env.example              # Environment variables template
└── README.md               # This file
```

## 🔌 API Endpoints

### Health Check
- `GET /health` - Check API status

### Curriculums
- `GET /api/curriculums` - Get all curriculums
- `GET /api/curriculums/:id` - Get curriculum by ID with full hierarchy
- `GET /api/curriculums/:id/stats` - Get curriculum statistics
- `POST /api/curriculums` - Create new curriculum
- `PUT /api/curriculums/:id` - Update curriculum
- `DELETE /api/curriculums/:id` - Delete curriculum

### Standards
- `GET /api/standards` - Get all standards with codes
- `GET /api/standards/:id` - Get standard by ID
- `GET /api/standards/mapping` - Get standards mapping across all levels
- `POST /api/standards` - Create new standard
- `PUT /api/standards/:id` - Update standard
- `DELETE /api/standards/:id` - Delete standard

### Standard Codes
- `POST /api/standards/:standardId/codes` - Add standard code
- `PUT /api/standards/:standardId/codes/:codeId` - Update standard code
- `DELETE /api/standards/:standardId/codes/:codeId` - Delete standard code

## 📊 Database Schema

The application uses a comprehensive MySQL database with the following key tables:

- **curriculums** - Main curriculum information
- **grades** - Grade levels within curriculums
- **books** - Books within grades
- **units** - Units within books
- **lessons** - Lessons within units
- **stages** - Learning stages within lessons
- **activities** - Activities within stages
- **standards** - Educational standards
- **standard_codes** - Standard codes and descriptions
- **Mapping tables** - Standards mapping to curriculum elements

## 🔧 Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

## 🛡️ Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing configuration
- **Rate Limiting**: API rate limiting
- **Input Validation**: Request validation and sanitization
- **SQL Injection Protection**: Parameterized queries
- **Error Handling**: Secure error responses

## 🚀 Deployment

### Production Setup

1. **Set environment variables**
   ```bash
   NODE_ENV=production
   PORT=3001
   DB_HOST=your_production_db_host
   DB_USER=your_production_db_user
   DB_PASSWORD=your_production_db_password
   ```

2. **Install production dependencies**
   ```bash
   npm install --production
   ```

3. **Start the server**
   ```bash
   npm start
   ```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3001

CMD ["npm", "start"]
```

## 📝 API Examples

### Create a Curriculum
```bash
curl -X POST http://localhost:3001/api/curriculums \
  -H "Content-Type: application/json" \
  -d '{
    "name": "KG Curriculum",
    "description": "Kindergarten educational program"
  }'
```

### Get Curriculum with Full Hierarchy
```bash
curl http://localhost:3001/api/curriculums/1
```

### Create a Standard
```bash
curl -X POST http://localhost:3001/api/standards \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ISTE Standards",
    "description": "International Society for Technology in Education Standards"
  }'
```

### Add Standard Code
```bash
curl -X POST http://localhost:3001/api/standards/1/codes \
  -H "Content-Type: application/json" \
  -d '{
    "code": "1.1.1",
    "title": "Empowered Learner - Articulate Goals",
    "description": "Students articulate personal learning goals...",
    "level": "K-2"
  }'
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the repository.
