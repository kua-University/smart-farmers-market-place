# Smart Farmer Marketplace Demo

## Overview
This project is a demo for a Smart Farmer Marketplace, designed to facilitate the buying and selling of agricultural products. It features user authentication, product management, and order processing, all built with Node.js.

## Features
- User authentication (login/register)
- Product listing and management
- Order creation and management
- RESTful API endpoints
- Simple HTML test client for API interaction

## Project Structure
```
├── auth.js                # Authentication logic
├── database.js            # Database connection and models
├── package.json           # Project metadata and dependencies
├── server.js              # Main server entry point
├── test-client.html       # Simple HTML client for testing API
├── routes/
│   ├── auth.js            # Auth-related routes
│   ├── orders.js          # Order-related routes
│   └── products.js        # Product-related routes
├── services/
    ├── orderService.js    # Business logic for orders
    └── productService.js  # Business logic for products
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher recommended)
- npm (Node package manager)

### Installation
1. Clone or download this repository.
2. Open a terminal in the project directory.
3. Run:
   ```bash
   npm install
   ```

### Running the Server
Start the server with:
```bash
node server.js
```
The server will start on the default port (usually 3000). You can change the port in `server.js` if needed.

### Testing the API
- Use the provided `test-client.html` file. Open it in your browser and interact with the API endpoints.
- Alternatively, use tools like Postman or curl to test the REST API.

## Folder Descriptions
- **routes/**: Contains route handlers for authentication, products, and orders.
- **services/**: Contains business logic for products and orders.

## Notes
- This is a demo project and may use in-memory or simple file-based storage. For production, integrate a real database.
- Error handling and security are basic and should be improved for real-world use.

## Author
- [Your Name Here]

## License
This project is for educational/demo purposes only.
