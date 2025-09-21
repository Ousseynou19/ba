# BCS Backend API

Flask backend API for Ba Computer Services website.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the application:
```bash
python app.py
```

The API will be available at `http://localhost:5000`

## API Endpoints

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create a new category
- `PUT /api/categories/<id>` - Update a category
- `DELETE /api/categories/<id>` - Delete a category

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create a new product
- `PUT /api/products/<id>` - Update a product
- `DELETE /api/products/<id>` - Delete a product

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create a new service
- `PUT /api/services/<id>` - Update a service
- `DELETE /api/services/<id>` - Delete a service

## Database

The application uses SQLite database (`bcs.db`) which will be created automatically when you first run the application.

## CORS

CORS is enabled for all origins to allow the React frontend to communicate with the API.