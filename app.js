import express from 'express';
import session from 'express-session';
import log from './middlewares/logger.js';
import messagesRoutes from './routes/api/V1/messages.js';
import adminRoutes from './routes/api/V1/admin.js';
import mongoose from 'mongoose';
import MongoStore from 'connect-mongo';
import dotenv from 'dotenv';
import cors from 'cors';
dotenv.config();

// connect to MongoDB
mongoose.connect(process.env.MONGODB)

.then(()=> {
  console.log('Connected to MongoDB');
})
.catch((err) => { 
  console.error('Error connecting to MongoDB:', err);
}); 



const app = express();

// Tell Express it is behind Render's proxy
app.set('trust proxy', 1)

// set up cors middleware
app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allow specific HTTP methods
  allowedHeaders: ['Content-Type', 'Authorization'], // Allow specific headers
}));

// set up a session middleware
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  store: MongoStore.create({
    client: mongoose.connection.getClient(),
    collectionName: 'sessions',
  }),

  cookie: {  
    httpOnly: true,
    secure: true,
    sameSite: 'none',
   } // set to true if using HTTPS
}));

app.use(log);
app.use(express.json());
app.use('/api/v1/messages', messagesRoutes);
app.use('/api/v1/admin', adminRoutes);



export default app;
