import {
    createContext,
    useEffect, useState
} from "react";
import API from "../services/api";
import socket from "../services/socket";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [authUser, setAuthUser] = useState(null);
    const [otherUsers, setOtherUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [onlineUsers, setOnlineUsers] = useState([]);

    const fetchOtherUsers = async () => {
        try {
            const response = await API.get("/user/");
            setOtherUsers(response.data);
        } catch (error) {
            console.log("Fetch users error:", error);
        }
    };

    useEffect(() => {
    const getAuthUser = async () => {
        try {
            const response = await API.get("/user/me");
            setAuthUser(response.data.user);
            await fetchOtherUsers();
        } catch (error) {
            setAuthUser(null);
            setOtherUsers([]);
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    getAuthUser();
}, []);

    useEffect(() => {
        if (authUser) {
    socket.connect();

    socket.on("connect", () => {
        console.log("Socket connected:", socket.id);
    });

    socket.on("connect_error", (error) => {
        console.log("Socket connection error:", error.message);
    });

    console.log("Socket connection requested");
}
    }, [authUser]);

    useEffect(() => {
    socket.on("getOnlineUsers", (users) => {
        setOnlineUsers(users);
    });

    return () => {
        socket.off("getOnlineUsers");
    };
}, []);

    return (
        <AuthContext.Provider
            value={{
                authUser,
                setAuthUser,
                loading,
                otherUsers,
                fetchOtherUsers,
                onlineUsers,
                setOnlineUsers
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;