"use client" 
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Textfield } from "@/components/Textfield";
import Image from "next/image";
import { Bungee_Tint } from "next/font/google";
import { Button } from "@/components/Button";

export default function Home() {
   const  [firstname,setFirstname] = useState ("")
   const  [lastname,setLastname] = useState ("")
   const [username,setUsername] = useState ("")
   const isFirstnameValid = () => {
    if (firstname==="") return "First name can not be empty."
    if (!/^[A-Za-z-]+$/.test(firstname)) return "First name cannot contain special characters or numbers.";
   }
   const isLastnameValid = () => {
    if (lastname === "") return "Last name cannot be empty...";
    if (!/^[A-Za-z-]+$/.test(lastname)) return "Last name cannot contain special characters or numbers.";
  };
  const isUsernameValid = () => {
    if (username === "") return "Username name cannot be empty...";
    if (!/^[a-z0-9-_.]+$/.test(username)) return "Username can only contain lowercase letters and digits only";
  };
  return (
    <div className="flex items-center justify-center h-screen w-full">
      <div className="flex flex-col w-120 min-h-[655px] p-8  bg-[#FFF] rounded-[8px]">
        <div className="space-y-2">
          <Logo/>
<h1 className="text-[26px] font-semibold shadow-gray-400">Join Us! 😎</h1>
<p className="text-[18px] font-semibold text-gray-400">Please provide all current information accurately.</p>
        </div>
<Textfield required={true} value={firstname} onChange={(e) =>{setFirstname(e.target.value)}} label="First name" placeholder="placeholder" error={isFirstnameValid()} />
<Textfield required={true} value={lastname} onChange={(e) =>{setLastname(e.target.value)}} label="Last name" placeholder="placeholder" error={isLastnameValid()}/>
<Textfield required={true} value={username} label="Username" placeholder="placeholder" onChange={(e) =>{setUsername(e.target.value)}} error={ isUsernameValid()} />
  <div className=" flex gap-2">
  <Button disabled={true} >Prev</Button>
  <Button >Next</Button>
  </div>
      
    </div>

    </div>
    
  );
}
