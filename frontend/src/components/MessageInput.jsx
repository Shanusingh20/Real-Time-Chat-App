
import { useState } from "react";
import { Send, Smile, Paperclip } from "lucide-react";

const MessageInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim() === "") return;

    onSendMessage(message);
    setMessage("");
  };

  return (
    <div className="flex items-center gap-3 p-4 border-t border-gray-200 bg-white">
      <Paperclip size={22} className="text-gray-500 cursor-pointer" />

      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSend();
        }}
        className="flex-1 bg-gray-100 rounded-full px-5 py-3 outline-none text-sm"
      />

      <Smile size={22} className="text-gray-500 cursor-pointer" />

      <button
        onClick={handleSend}
        className="bg-purple-400 hover:bg-purple-500 text-white p-3 rounded-full transition"
      >
        <Send size={18} />
      </button>
    </div>
  );
};

export default MessageInput;
