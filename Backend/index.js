import express from "express"
import cors from "cors"
const app = express()
import dotenv from "dotenv"
import connectDB from "./utils/db.js";
import TodoRouter from "./Routes/Todo.Route.js";
app.use(express.json());
app.use(express.urlencoded({extended:true}));
const corsOptions = {
    origin:'http://localhost:5173',
    Credentials:true
}
app.use(cors(corsOptions));
dotenv.config({});
const port = process.env.port || 3000;
app.use("/api/v1/todo",TodoRouter);

app.listen(port,()=>{
    console.log(`server running at port ${port}`);
    connectDB();
})