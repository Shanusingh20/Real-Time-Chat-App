
import { Search, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import API from "../services/api";


const Sidebar = ({ selectedUser, onSelectUser }) => {
  const navigate = useNavigate();
  const { setAuthUser, otherUsers, onlineUsers } = useAuth();

  const handleLogout = async () => {
    try {
      await API.get("/user/logout");
      setAuthUser(null);
      navigate("/");
    } catch (error) {
      console.log("Logout error: ", error);
    }
  }
  return (
    <div className="w-1/3 border-r border-gray-200 p-5">

      {/* Sidebar Header */}
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-800">
          Messages
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          Connect with your friends
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-5">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search users..."
          className="w-full bg-gray-100 rounded-lg py-3 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      {/* User List */}
      <div className="space-y-2">
        {otherUsers.map((user) => (
          <div
            key={user._id}
            onClick={() => onSelectUser(user)}
            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${selectedUser?._id === user._id ? "bg-purple-100" : "hover:bg-purple-50"}`}
          >
            {/* Profile Photo */}
            <div className="relative">
              <img
                src={user.profilePhoto}
                alt={user.fullName}
                className="w-12 h-12 rounded-full object-cover"
              />

              {onlineUsers.includes(user._id) && (
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              )}


            </div>

            {/* User Details */}
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-gray-800">
                {user.fullName}
              </h3>

              <p className="text-xs text-gray-500 truncate">
                @{user.username}
              </p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 w-full p-3 text-gray-600 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition">
        <LogOut size={20} />
        <span>Logout</span>
      </button>

    </div>
  );
};

export default Sidebar;
