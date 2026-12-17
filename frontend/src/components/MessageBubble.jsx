
const MessageBubble = ({ message, isOwnMessage }) => {
  return (
    <div
      className={`flex mb-4 ${
        isOwnMessage ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[70%] px-4 py-2 rounded-2xl ${
          isOwnMessage
            ? "bg-purple-300 text-gray-900 rounded-br-none"
            : "bg-gray-100 text-gray-800 rounded-bl-none"
        }`}
      >
        <p>{message.text}</p>

        <p className="text-xs text-gray-500 text-right mt-1">
          {message.time}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
