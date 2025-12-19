import { Box, Button, Portal, Tooltip } from "@chakra-ui/react";
import { CiSearch } from "react-icons/ci";
import { Text, Menu ,Avatar} from "@chakra-ui/react";
import { Bell} from "lucide-react";
import { useChat } from '../../../src/context/chatProvider';
import ProfileModel from "./ProfileModel";
import { useState } from "react";
import SearchDrawer from "./SearchDrawer";

const setlogout = () => {
  localStorage.removeItem("userInfo");
  window.location.reload();
}

const SideDrawer = () => {
  const {user}=useChat();
    const [openProfile, setOpenProfile] = useState(false);
    const [openSearch, setOpenSearch] = useState(false);

  return (
    <>
      <SearchDrawer
        open={openSearch}
        onClose={() => setOpenSearch(false)}
      />
       <ProfileModel
        user={user}
        open={openProfile}
        onClose={() => setOpenProfile(false)}
      />
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        bg="white"
        w="100%"
        p="5px 10px 5px 10px"
        borderWidth="5px"
      >
        <Tooltip.Root>
          <Tooltip.Trigger asChild _placeholder={"bottom"}>

            <Button  variant="ghost"
            onClick={() => setOpenSearch(true)}> <CiSearch />
              <Text d={{ base: "none", md: "flex" }} px={2}>Search User</Text> </Button>
          </Tooltip.Trigger>

        </Tooltip.Root>
        <Text fontSize="2xl" fontFamily="Work sans">
          Talk-A-Tive
        </Text>
        <div>
          <Menu.Root>
            <Menu.Trigger asChild>
              <Button variant="ghost" size="sm">
                      <Bell size={16} />
                    </Button>
            </Menu.Trigger>
            <Portal>
              <Menu.Positioner>
                <Menu.Content>
                  {/* <Menu.Item >
                    

                   
                  </Menu.Item> */}
                </Menu.Content>
              </Menu.Positioner>
            </Portal>

          </Menu.Root>
          <Menu.Root>
            <Menu.Trigger asChild>
              <Button variant="outline" size="sm">
                <Avatar.Root>
      <Avatar.Fallback name={user?.name} />
      <Avatar.Image src={user?.pic} />
    </Avatar.Root>
              </Button>
            </Menu.Trigger>
            <Portal>
              <Menu.Positioner>
                <Menu.Content>
                  <Menu.Item
                  value="profile" onClick={() => setOpenProfile(true)}>
                    My Profile
                  </Menu.Item>

                  <Menu.Item
                    value="delete" onClick={setlogout}
                    color="fg.error"
                    _hover={{ bg: "bg.error", color: "fg.error" }}
                  >
                    Delete...
                  </Menu.Item>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>
        </div>

      </Box>
    </>
  );
};

export default SideDrawer;
