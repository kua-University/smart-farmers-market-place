// database.js
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');
const bcrypt = require('bcryptjs');

let db;

async function initializeDatabase() {
    db = await open({
        filename: path.join(__dirname, 'marketplace.db'),
        driver: sqlite3.Database
    });

    // Create tables
    await db.exec(`
        -- Users table
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            name TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('farmer', 'consumer', 'admin')),
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        -- Products table
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            farmer_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            description TEXT,
            price REAL NOT NULL,
            quantity INTEGER NOT NULL DEFAULT 0,
            category TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (farmer_id) REFERENCES users(id)
        );

        -- Orders table
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            status TEXT NOT NULL DEFAULT 'PENDING',
            total_amount REAL NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        -- Order items table
        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL,
            price_at_time REAL NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id),
            FOREIGN KEY (product_id) REFERENCES products(id)
        );
    `);

    // Insert sample data if empty
    const userCount = await db.get('SELECT COUNT(*) as count FROM users');
    
    if (userCount.count === 0) {
        const hashedPassword = await bcrypt.hash('password123', 10);
        
        await db.run(`
            INSERT INTO users (email, password, name, role) VALUES
            ('farmer@example.com', ?, 'John Farmer', 'farmer'),
            ('consumer@example.com', ?, 'Jane Consumer', 'consumer'),
            ('admin@example.com', ?, 'Admin User', 'admin')
        `, [hashedPassword, hashedPassword, hashedPassword]);

        await db.run(`
            INSERT INTO products (farmer_id, name, description, price, quantity, category) VALUES
            (1, 'Fresh Tomatoes', 'Organic tomatoes from local farm', 2.50, 100, 'Vegetables'),
            (1, 'Green Peppers', 'Crisp green peppers', 1.80, 75, 'Vegetables'),
            (1, 'Strawberries', 'Sweet fresh strawberries', 4.00, 50, 'Fruits')
        `);
    }

    console.log('Database initialized successfully');
    return db;
}

function getDb() {
    return db;
}

module.exports = { initializeDatabase, getDb };