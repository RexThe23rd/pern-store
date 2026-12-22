import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv'
import productRoutes from './routes/productRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { sql } from './config/db.js';
import { aj } from './lib/arcjet.js';
import cookieParser from 'cookie-parser';
import path from "path"

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.resolve();

app.use(cors({
    origin: [
        'http://localhost:5173',
    ],
    credentials: true
}));

app.use(express.json());
app.use(helmet({ contentSecurityPolicy: false, }));
app.use(morgan('dev'));
app.use(cookieParser());

app.use(async (req, res, next) => {
    try {
        const decision = await aj.protect(req, {
            requested: 1
        })

        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) {
                res.status(429).json({ error: "Too many requests." });
            } else if (decision.reason.isBot()) {
                res.status(403).json({ error: "Bot access denied." });
            } else {
                res.status(403).json({ error: "Forbidden." });
            }
            return;
        }

        if (decision.results.some((result) => result.reason.isBot() && result.reason.isSpoofed())) {
            res.status(403).json({ error: "Spoofed bot access denied." });
            return;
        }

        next();
    } catch (error) {
        console.error("Arcjet error:", error);
        next(error);
    }
})

app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "/frontend/dist")))
    app.get("/{*splat}", (req, res) => {
        res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"))
    })
}

async function initDB() {
    try {
        await sql`
            CREATE TABLE IF NOT EXISTS products (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                image VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        await sql`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                username VARCHAR(50) UNIQUE NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        console.log("Database initialized successfully");
    } catch (err) {
        console.error("error initDB:", err.message);
    }
}

initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((err) => {
    console.error("Failed to initialize database:", err);
    process.exit(1);
});