import {
  Button,
  Field,
  Group,
  Input,
  Stack,
  StackSeparator,
} from "@chakra-ui/react";
import { toaster } from "../ui/toaster";
import { useNavigate } from "react-router-dom";

import React, { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showpass, setShowPassword] = useState(false);
const [loading, setLoading] = useState(false);
  const toggleShow = () => setShowPassword(!showpass);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toaster.create({
        type: "error",
        title: "Error",
        description: "Please fill all the fields",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        toaster.create({
          type: "error",
          title: "Login failed",
          description: data.message || "Invalid credentials",
        });
        return;
      }

      // Save user
      localStorage.setItem("userInfo", JSON.stringify(data));

      toaster.create({
        type: "success",
        title: "Success",
        description: "Login successful",
      });

      navigate("/chat");
    } catch (err) {
      console.error(err);
      toaster.create({  
        type: "error",
        title: "Error",
        description: "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Stack separator={<StackSeparator />} spacing={4}>

        {/* Email */}
        <Field.Root required>
          <Field.Label>Email <Field.RequiredIndicator /></Field.Label>
          <Input
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field.Root>

        {/* Password */}
        <Field.Root required>
          <Field.Label>Password <Field.RequiredIndicator /></Field.Label>

          <Group attached w="full">
            <Input
              flex="1"
              placeholder="Enter your password"
              type={showpass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              variant="surface"

              w="100px"
              onClick={toggleShow}
            >
              {showpass ? "Hide" : "Show"}
            </Button>
          </Group>
        </Field.Root>

        {/* Submit Button */}
        <Button
          variant="surface"

          w="100%"
          onClick={submitHandler}
        >
          Login
        </Button>
        <Button
          variant="solid"
          backgroundColor="red.500"
          w="100%"
          onClick={() => {
            setEmail("pass@gmail.com");
            setPassword("Pass@123");
          }}

        >
          Get Guest User Credentials

        </Button>

      </Stack>
    </div>
  );
};

export default Login;
