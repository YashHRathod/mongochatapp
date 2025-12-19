import {
  Button,
  Field,
  Group,
  Input,
  Stack,
  StackSeparator,
} from "@chakra-ui/react";
import { set } from "mongoose";
import { Toaster, toaster } from "../ui/toaster"
import React, { useState } from "react";




const Signup = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pic, setPic] = useState(null);
  const [loading, setLoading] = useState(false);
  const uploadImage = (file) => {
    const formData = new FormData();
    
    formData.append("file", file);
    formData.append("upload_preset", "chatapp");
    formData.append("cloud_name", "dvkgktjif");
    setLoading(true);
    return fetch("https://api.cloudinary.com/v1_1/dvkgktjif/image/upload", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => data.url)
      .catch((error) => {
        console.error("Error uploading image:", error);
        throw error;
      })
      .finally(() => {
        setLoading(false);
      });
  
  };

  // Show/Hide password functionality


  const [showpass, setShowPassword] = useState(false);
  const [showpass2, setShowPassword2] = useState(false);
  const toggleShow = () => setShowPassword(!showpass);
  const toggleShow2 = () => setShowPassword2(!showpass2);
  const enterhandler = (e) => {
    if (e.key === "Enter") {
      submithandler(e);
    }
  };
  const submithandler = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      console.log("Passwords do not match");
      toaster.create({
        type: "error",
        title: "Error",
        description: "Passwords do not match",
      });
      return;
    }

    const userData = {
      name,
      email,
      password,
    };
    if(!name ){
      toaster.create({
        type: "error",
        title: "Error",
        description: "Please write your name appropriately",
      });
      return;
    }
    if(!email ){
      toaster.create({
        type: "error",
        title: "Error",
        description: "Please write your email appropriately",
      });
      return;
    }
    if(!password ){
      toaster.create({
        type: "error",  
        title: "Error",
        description: "Please write your password ",
      });
      return;
    }

    if (pic) {
      try {
        console.log("Uploading image...");
        if(pic.type !== "image/jpeg" && pic.type !== "image/png") {
          console.log("Please select a JPEG or PNG image.");
          toaster.create({
            type: "error",
            title: "Error",
            description: "Please select a JPEG or PNG image.",
          });
          return;
        }
        console.log("Selected image type:", pic.type);
        const picUrl = await uploadImage(pic);
        userData.pic = picUrl;  // add pic URL to userData
      } catch (error) {
        console.error("Error uploading image:", error);
        return;
      }   
    } else {
      userData.pic = "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"; // default pic
    } 

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await res.json();
      console.log("Signup success:", data);
      toaster.create({
        type: "success",
        title: "Success",
        description: "Registration Successful",
      });

    } catch (err) {
      console.log("Signup error:", err);
      toaster.create({
        type: "error",
        title: "Error",
        description: "Error occurred during registration",
      });
    }finally{
       setLoading(false);
    }
   
  };

  return (
    <div>
      <Stack separator={<StackSeparator />} spacing={4}>


        <Field.Root required>
          <Field.Label>Email <Field.RequiredIndicator /></Field.Label>
          <Input
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field.Root>


        <Field.Root required>
          <Field.Label>Name <Field.RequiredIndicator /></Field.Label>
          <Input
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Field.Root>
        {/* password */}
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

            <Button variant="surface"  w="100px" textcolor="white" onClick={toggleShow}>
              {showpass ? "Hide" : "Show"}
            </Button>
          </Group>
        </Field.Root>


        {/* Confirm Password */}
        <Field.Root required>
          <Field.Label>Confirm Password <Field.RequiredIndicator /></Field.Label>
          <Group attached w="full">
            <Input
              flex="1"
              placeholder="Confirm your password"
              type={showpass2 ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <Button variant="surface"  w="100px" onClick={toggleShow2}>
              {showpass2 ? "Hide" : "Show"}
            </Button>
          </Group>
        </Field.Root>

        {/* Profile Picture */}
        <Field.Root>
          <Field.Label>Profile Picture</Field.Label>
          <Input
            type="file"
            onChange={(e) => setPic(e.target.files[0])}
          />
        </Field.Root>
        <Button variant="surface" w="100%" onClick={submithandler} onKeyDown={enterhandler} type="submit">
        {loading ? "Signing Up..." : "Sign Up"}

        </Button>
      </Stack>
    </div>
  );
};


export default Signup;


