import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [selectedChat,setSelectedChat]=useState(null);
  const [chats,setChats]=useState();
  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    setUser(userInfo);
   

    if (!userInfo) {
      navigate("/");
    } else {
      navigate("/chat");
    }
  }, [navigate]);
  console.log("user in chatprovider", user);

  return (
    <ChatContext.Provider value={{ user, setUser,setSelectedChat,selectedChat,setChats,chats }}>
      {children}
    </ChatContext.Provider>
  );
};


// custom hook
export const useChat = () => useContext(ChatContext);
