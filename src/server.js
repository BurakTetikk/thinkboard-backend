import express from 'express';
import noteRoutes from "./routes/noteRoutes.js";
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// middleware

app.use(express.json());
app.use(rateLimiter)

// app.use((req, res, next) => {
//     console.log(`Request method: ${req.method} Request URL: ${req.url}`);
//     next();
// });

app.use('/api/notes', noteRoutes);

connectDB().then(() => {

    app.listen(PORT, () => console.log('Server is running on port', PORT));

});


