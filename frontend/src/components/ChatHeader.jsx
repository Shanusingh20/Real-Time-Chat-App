
import { MoreVertical, Phone, Video } from "lucide-react";

const ChatHeader = ({ selectedUser }) => {
  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-purple-100">
      <div className="flex items-center gap-3">
        <img
          src={selectedUser.profilePhoto}
          alt={selectedUser.fullName}
          className="w-11 h-11 rounded-full object-cover"
        />

        <div>
          <h2 className="font-semibold text-gray-800">
            {selectedUser.fullName}
          </h2>
          <p className="text-sm text-green-500">Online</p>
        </div>
      </div>

      <div className="flex items-center gap-4 text-gray-600">
        <Phone size={20} className="cursor-pointer" />
        <Video size={22} className="cursor-pointer" />
        <MoreVertical size={22} className="cursor-pointer" />
      </div>
    </div>
  );
};

export default ChatHeader;
