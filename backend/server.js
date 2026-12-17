// const express = require("express");//Method one to import any package
import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import connectDB from "./config/database.js";
import userRoute from "./routes/userRoute.js";
import messageRoute from "./routes/messageRoute.js"
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import initializeSocket from "./socket/socket.js"
dotenv.config({});

const app = express();

const httpServer = createServer(app);
const io = initializeSocket(httpServer);

app.set("io", io);

const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

//middleware
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/user", userRoute);
app.use("/api/v1/message", messageRoute);

httpServer.listen(PORT, () => {
    connectDB()
    console.log(`My server is running at port ${PORT}`);
});