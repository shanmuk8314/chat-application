import express from "express"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.route.js";
import {connectDB} from "./lib/db.js"

dotenv.config(); //to use the values from env file.
const app = express();
app.use(express.json())


app.use("/api/auth",authRoutes)
const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on port : ${PORT}\nhttp://localhost:${PORT}`);
    connectDB();
});

export default app;

