
import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import dbConfig from "./database/database";
import cookieParser from "cookie-parser";
import openaiRoute from "./routes/openaiRouter/openaiRouter";
import AccountRouter from "./routes/AccountRouter/AccountRouter";

//dotenv//
dotenv.config()

///database connection//
dbConfig()

//app//
const app = express()

//middile ware//
app.use(express.json());
app.use(express.urlencoded({ extended: true}))
app.use(cors())
app.use(cookieParser())
    
//ROUTER //
app.use("/api", openaiRoute);
app.use("/api", AccountRouter)

//PORT CONNECTION//
const port = process.env.PORT || 4000

app.listen(port, () =>{
    console.log("connceted to port", port)
})