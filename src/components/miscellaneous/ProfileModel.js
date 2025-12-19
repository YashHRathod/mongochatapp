import {
  Button,
  Dialog,
  Portal,
  Avatar,
  Text
} from "@chakra-ui/react";
import { Circle } from "lucide-react";
import { Image } from "@chakra-ui/react"

const ProfileModel = ({ user, open, onClose }) => {
  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header 
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            >
              <Dialog.Title fontSize="3xl"
                fontWeight="bold" >{user?.name}</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body 
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            >
               <Image
    src={user?.pic}
    boxSize="150px"
    borderRadius="full"
    fit="cover"
    alt={user?.name}
  />
              <Text fontSize="xl">{user?.email}</Text>
            </Dialog.Body>

            <Dialog.Footer>
              <Button onClick={onClose}>Close</Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default ProfileModel;
