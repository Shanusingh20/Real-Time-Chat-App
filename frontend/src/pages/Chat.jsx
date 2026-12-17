
import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import Sidebar from "../components/Sidebar";
import ChatHeader from "../components/ChatHeader";
import ChatWindow from "../components/ChatWindow";
import MessageInput from "../components/MessageInput";
import { useAuth } from "../context/useAuth";
import API from "../services/api";
import socket from "../services/socket";

const Chat = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const { authUser } = useAuth();


  useEffect(() => {
    if (!selectedUser) return;

    let ignore = false;

    const loadMessages = async () => {
      try {
        const response = await API.get(`/message/get/${selectedUser._id}`);

        if (ignore) return;

        const formattedMessages = response.data.map((msg) => ({
          id: msg._id,
          text: msg.message,
          time: new Date(msg.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          isOwnMessage: String(msg.senderId) === String(authUser._id),
        }));

        setMessages(formattedMessages);
      } catch (error) {
        if (!ignore) {
          console.log("Fetch messages error:", error);
        }
      }
    };

    loadMessages();

    return () => {
      ignore = true;
    };
  }, [selectedUser, authUser]);

  useEffect(() => {
    const handleNewMessage = (newMessage) => {
      if (
        selectedUser &&
        (
          String(newMessage.senderId) === String(selectedUser._id) ||
          String(newMessage.receiverId) === String(selectedUser._id)
        )
      ) {
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            id: newMessage._id,
            text: newMessage.message,
            time: new Date(newMessage.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            isOwnMessage: String(newMessage.senderId) === String(authUser._id),
          },
        ]);
      }
    };

    socket.on("newMessage", handleNewMessage);

    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [selectedUser, authUser]);

  const handleSendMessage = async (text) => {
    try {
      await API.post(`/message/send/${selectedUser._id}`, {
        message: text,
      });

      const response = await API.get(`/message/get/${selectedUser._id}`);

      const formattedMessages = response.data.map((msg) => ({
        id: msg._id,
        text: msg.message,
        time: new Date(msg.createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isOwnMessage: String(msg.senderId) === String(authUser._id),
      }));

      setMessages(formattedMessages);
    } catch (error) {
      console.log("Send message error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl h-[85vh] bg-white rounded-2xl shadow-lg overflow-hidden">

        <header className="bg-purple-300 text-purple-950 px-6 py-4 flex items-center gap-3">
          <MessageCircle size={28} />
          <h1 className="text-2xl font-bold">ChatApp</h1>
        </header>

        <div className="flex h-[calc(100%-68px)]">

          <Sidebar
            selectedUser={selectedUser}
            onSelectUser={setSelectedUser}
          />

          <main className="flex-1 flex flex-col min-w-0">

            {selectedUser ? (
              <>
                <ChatHeader selectedUser={selectedUser} />

                <ChatWindow messages={messages} />

                <MessageInput onSendMessage={handleSendMessage} />
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle
                    size={60}
                    className="mx-auto text-purple-500 mb-4"
                  />

                  <h2 className="text-xl font-semibold text-gray-800">
                    Welcome to ChatApp
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Select a conversation to start chatting.
                  </p>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
};

export default Chat;
