import { sql } from '../config/db.js';
import bcrypt from 'bcrypt';
import { generateToken } from '../lib/utils.js';

export const createUser = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: 'all fields are required'
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await sql`
            INSERT INTO users (username, email, password_hash)
            VALUES (${username}, ${email}, ${hashedPassword})
            RETURNING id, username, email, created_at
        `;

        const user = newUser[0];

        generateToken(user.id, res);

        res.status(201).json({
            success: true,
            data: user
        });

    } catch (error) {
        console.log("error in createUser function", error.message);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Email and password are required.'
        });
    }

    try {
        const users = await sql`
            SELECT id, username, email, password_hash
            FROM users
            WHERE email = ${email}
        `;

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        const user = users[0];

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        generateToken(user.id, res);

        res.status(200).json({
            success: true,
            data: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Error in loginUser:", error.message);

        res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

export const logoutUser = (req, res) => {
    res.clearCookie('jwt', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    res.status(200).json({
        success: true,
        message: 'Logged out successfully.'
    });
};

export const getMe = async (req, res) => {
    try {
        const users = await sql`
            SELECT id, username, email, created_at
            FROM users
            WHERE id = ${req.userId}
        `;

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found.'
            });
        }

        res.status(200).json({
            success: true,
            data: users[0]
        });

    } catch (error) {
        console.error('Error in getMe:', error.message);

        res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};