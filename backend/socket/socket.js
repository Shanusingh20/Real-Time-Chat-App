import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser"

const userSocketMap = {};

const initializeSocket = (httpServer) => {
    const io = new Server(httpServer, {
        cors: {
            origin: "http://localhost:5173",
            credentials: true,
        },
    });

    io.use((socket, next) => {
        try {
            const cookieHeader = socket.handshake.headers.cookie || "";

const token = cookieHeader
    .split("; ")
    .find((item) => item.startsWith("token="))
    ?.split("=")[1];

            if (!token) {
                return next(new Error("Authentication required"));
            }

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET_KEY
            );

            socket.userId = decoded.userId;

            next();
        } catch (error) {
            console.log("Socket JWT error:", error.name);
            console.log("Socket JWT message:", error.message);
            next(new Error("Invalid authentication token"));
        }
    });

    io.on("connection", (socket) => {
        const userId = socket.userId;

        userSocketMap[userId] = socket.id;

        console.log("User connected:", userId);
        console.log("Connected users:", userSocketMap);

        io.emit("getOnlineUsers", Object.keys(userSocketMap));

        socket.on("disconnect", () => {
            delete userSocketMap[userId];
             io.emit("getOnlineUsers", Object.keys(userSocketMap));

            console.log("User disconnected:", userId);
            console.log("Connected users:", userSocketMap);
        });
        
    });

    return io;
};

export { userSocketMap }
export default initializeSocket;