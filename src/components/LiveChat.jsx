import { useEffect, useState } from "react"
import Chat from "./Chat"
import { useDispatch, useSelector } from "react-redux"
import { addChatMessage } from "../store/chatSlice";
import randomName from "../utils/randomName";
import randomMessage from "../utils/randomMessage";

const LiveChat = () => {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const chatMessages = useSelector((store) => store.chat.messages);
  
  useEffect(() => {
    // Long / API Pooling
    const timer = setInterval(() => {
        dispatch(addChatMessage({name: randomName(), message: randomMessage(13) + " 👋"}))
    },1000)
    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(timer);
  },[])

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addChatMessage({name: "Praveen", message}));
    setMessage("");
  }
  
  return (
    <div className="live-chat">
        <div className="live-chat-container">
            {chatMessages.map((chat, index) => <Chat key={index} chatData={chat}/>)}
        </div>
        <form onSubmit={handleSubmit} className="live-chat-form">
            <input value={message} onChange={(e) => setMessage(e.target.value)} type="text" placeholder="Chat..." />
        </form>
    </div>
  )
}

export default LiveChat