# Simple E-commerce Store

A full-stack e-commerce application built with React, Node.js, Express, and MySQL.

## Features

- Browse products with descriptions and prices
- Add items to shopping cart
- Remove items from cart
- Clear entire cart
- Checkout functionality (simulated)
- Responsive design
- Docker containerization

## Tech Stack

- **Frontend**: React 19, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MySQL (MariaDB)
- **Containerization**: Docker & Docker Compose

## Getting Started

### Prerequisites

- Docker and Docker Compose installed on your system

### Running the Application

1. Clone the repository
2. Navigate to the project directory
3. Run the following command:

```bash
docker-compose up --build
```

4. Open your browser and visit:
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:5001

### API Endpoints

- `GET /products` - Retrieve all products
- `POST /checkout` - Process checkout (accepts cart items)

## Project Structure

```
ecommerce-app/
├── backend/          # Node.js/Express backend
│   ├── Dockerfile
│   ├── package.json
│   ├── index.js      # Main server file
│   └── init.sql      # Database initialization
├── frontend/         # React frontend
│   ├── Dockerfile
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── App.js
│       ├── App.css
│       └── index.js
├── docker-compose.yml
└── README.md
```

## Development

To run in development mode:

1. Start the database:
```bash
docker-compose up db
```

2. Start the backend:
```bash
cd backend
npm install
npm start
```

3. Start the frontend:
```bash
cd frontend
npm install
npm start
```

## License

This project is for educational purposes.
