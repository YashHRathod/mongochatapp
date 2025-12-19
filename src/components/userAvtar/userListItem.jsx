import { Box, Text, Avatar } from "@chakra-ui/react";

const UserListItem = ({ user, handleFunction }) => {
  return (
    <Box
      onClick={handleFunction}
      cursor="pointer"
      bg="gray.100"
      _hover={{ bg: "teal.400", color: "white" }}
      w="100%"
      display="flex"
      alignItems="center"
      px={3}
      py={2}
      mb={2}
      borderRadius="lg"
    >
      <Avatar.Root size="sm" mr={3}>
        <Avatar.Image src={user?.pic} />
        <Avatar.Fallback name={user?.name} />
      </Avatar.Root>

      <Box>
        <Text fontWeight="bold">{user?.name}</Text>
        <Text fontSize="xs">
          <b>Email:</b> {user?.email}
        </Text>
      </Box>
    </Box>
  );
};

export default UserListItem;

