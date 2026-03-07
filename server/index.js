import 'dotenv/config'; // Read in environment variables
import express, { json } from 'express';

import projectRoutes from './routes/project.js';
import { connectDb } from './config/database.js';

// Create the express app
const app = express();

// Middleware
app.use(json()); // Converts JSON request body into a JavaScript object and stores in req.body

// Routes
app.use('/api/project', projectRoutes);

const port = 3000;
app.listen(port, async () => {
  console.log(`Listening on port ${port}`);
  await connectDb();
});

export default app;
