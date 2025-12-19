import {
  Drawer,
  Button,
  Portal,
  Input,
  Stack,
  Text,
  Toast,
} from "@chakra-ui/react";
import { useState } from "react";
import {toaster} from "../ui/toaster";
import axios from "axios";
import UserListItem from "../userAvtar/userListItem";
import { useChat } from "../../context/chatProvider";

const SearchDrawer = ({ open, onClose }) => {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const {user, setUser,setSelectedChat,selectedChat,setChats,chats}=useChat();
  const [loading, setLoading] = useState(false);    
  const emptysearch=async ()=>{
    setSearchResult([]);
    setSearch("");
  }
  const handleSearch = async () => {
    if (!search) {
       toaster.create({
        type:"error",
        title:"Error",
          description: "Please fill all the fields",
       });
       return;
    }

    try {
      setLoading(true);

      const { data } = await axios.get(
        `http://localhost:5000/api/user?search=${search}`,
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              localStorage.getItem("userInfo")
            )?.token}`,
          },
        }
      );


      setSearchResult(data);
      
      setLoading(false);
      if(data.length===0){
        toaster.create({
            type:"warning",
            title:"Error",
            duration:"2000",
            description:"No such user Exist",
            position:"bottom-left",
        });



      }
    } catch (error) {
      console.error("Search failed", error);
      setLoading(false);
      toaster.create({
        type:"error",
        Title:"Error",
        description:"Failed to load search result",
      });
    }
  };


  const accessChat = async (userid)=>{
    try{
      setLoading(true);
      console.log(userid);
      const config={
        headers:{"content-type":"application/json",
        Authorization:`Bearer ${JSON.parse(
              localStorage.getItem("userInfo")
            )?.token}`,
          },
      }
      console.log(config);
      const {data}=await axios.post(`http://localhost:5000/api/chat`,{userId:userid},config)
      console.log(data);
      setSelectedChat(data);
      onClose();
       setSearch("");
    setSearchResult([]);
      setLoading(false);




    }  
    catch{
      toaster.create({
        type:"error",
        title:"Error",
        description:"Unable to create chat"
      });
    }
  };

  return (
    <Drawer.Root open={open} onOpenChange={onClose} placement="left">
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>

            <Drawer.Header>
              <Drawer.Title fontSize="xl">
                Search Users
              </Drawer.Title>
            </Drawer.Header>

            <Drawer.Body>
  <Stack spacing={4}>
    <Input
      placeholder="Search by name or email"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <Button
      colorScheme="blue"
      onClick={handleSearch}
      isLoading={loading}
    >
      Search
    </Button>

    {searchResult.map((user) => (
      <UserListItem
        isDisabled={loading}
        key={user._id}
        user={user}
        handleFunction={() => {
          // later: open or create chat
          accessChat(user._id);
          // console.log(user._id);
        }}
      />
    ))}
  </Stack>
</Drawer.Body>


            <Drawer.CloseTrigger asChild>
              <Button
                variant="ghost"
                position="absolute"
                top="2"
                right="2"
                onClick={emptysearch}
              >
                ✕
              </Button>
            </Drawer.CloseTrigger>

          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};

export default SearchDrawer;
