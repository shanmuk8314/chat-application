import express from "express"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import {connectDB} from "./lib/db.js"
import cookiesParcer from "cookie-parser" // It will convert the raw data into structured format like JSON

dotenv.config(); //to use the values from env file.
const app = express();
app.use(express.json())
app.use(cookiesParcer());

app.use("/api/auth",authRoutes)
app.use("/api/message",messageRoutes)
const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on port : ${PORT}\nhttp://localhost:${PORT}`);
    connectDB();
});

export default app;

