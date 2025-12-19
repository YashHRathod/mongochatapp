import { Box, Center, Container, Tabs, Text } from '@chakra-ui/react'
import { LuFolder, LuSquareCheck, LuUser } from "react-icons/lu"
import Login from '../components/Authentication/Login'
import Signup from '../components/Authentication/Signup'

import React from 'react'

const HomePage = () => {
  return (
    <div>
      <Container maxW="container.xl" centerContent>
        <Box d="flex"  justifyContent="center"   bg={'white'} w="700px"  borderRadius="lg" borderWidth="1px" m="40px 0 15px 0">
          <Text fontSize="4xl" display="flex" fontWeight="bold" padding={4} color={'black'} justifyContent="center" >Talk-a-tive</Text>
        </Box>
        <Box d="flex"  justifyContent="center" textColor={'black'} bg={'white'} w="700px" p={4} borderRadius="lg" borderWidth="1px">

           <Tabs.Root defaultValue="Login" variant="plain">
      <Tabs.List w="100%" bg="bg.muted" rounded="l3" p="1">
        <Tabs.Trigger  w="50%" value="Login">
          <LuUser />
          Login
        </Tabs.Trigger>
        <Tabs.Trigger w="50%" value="Signup">
          <LuFolder />
          Signup
        </Tabs.Trigger>
        <Tabs.Indicator rounded="l2" />
      </Tabs.List>
      <Tabs.Content color="black" value="Login"><Login /></Tabs.Content>
      <Tabs.Content color="black" value="Signup"><Signup /></Tabs.Content>

    </Tabs.Root>

          </Box>
        

      </Container>
    </div>
  )
}

export default HomePage
