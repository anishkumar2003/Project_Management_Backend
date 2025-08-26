import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:8000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  }),
);

// Routes
import healthCheckRouter from './routes/healthcheck.router.js';
app.use('/api/v1/healthcheck', healthCheckRouter);

import signUpRouter from './routes/signup.js';
app.use('/api/v1/signup', signUpRouter);

export default app;
