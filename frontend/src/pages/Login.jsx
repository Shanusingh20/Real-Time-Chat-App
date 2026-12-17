
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/useAuth";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { setAuthUser, fetchOtherUsers } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            const response = await API.post("/user/login", {
                username,
                password,
            });
            const userResponse = await API.get("/user/me");
            setAuthUser(userResponse.data.user);
            await fetchOtherUsers();
            alert(response.data.message || "Login successfull !");
            navigate("/chat");
        } catch (error) {
            console.log("Login error : ", error);

            alert(
                error.response?.data?.message || error.message || "Login Failed. Please try again."
            )
        }
        finally{
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-purple-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <div className="text-center mb-8">
                    <MessageCircle
                        size={45}
                        className="mx-auto text-purple-500 mb-3"
                    />

                    <h1 className="text-3xl font-bold text-gray-800">
                        Welcome Back!
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Login to continue chatting
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">

                    <div>
                        <label className="block text-gray-700 mb-2">
                            Username
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-400"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-400"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-purple-400 hover:bg-purple-500 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
                    >
                        {loading ? "Logging in ..." : "Login"}
                    </button>

                </form>

                <p className="text-center text-gray-500 mt-6">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-purple-600 font-semibold cursor-pointer"
                    >
                        Sign Up
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Login;

