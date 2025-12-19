import React, { useEffect,useState } from 'react'

import ChatState from '../context/chatProvider';
import SideDrawer from '../components/miscellaneous/SideDrawer';
import Mychat from '../components/miscellaneous/MyChat';
import ChatBox from '../components/miscellaneous/ChatBox';
import { Box } from '@chakra-ui/react';
import { useChat } from '../context/chatProvider';
import {toaster} from "../components/ui/toaster"
const ChatPage = () => {
   const { user, setUser } = useChat();
  const [chats, setChats] = useState([]);

  console.log("user in chatpage", user)
  return (
    
    <div style={{width:"100%" }}>
   { user && <SideDrawer/>}
   <Box
    display="flex"
    justifyContent="space-between"
    width="100%"
    height="91.5vh"
    padding="10px"
   >

    {user && <Mychat/>}
    {user && <ChatBox/>}
   </Box>
     
    </div>
  );
}


export default ChatPage;
