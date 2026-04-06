"use client";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Textfield } from "@/components/Textfield";
import Image from "next/image";
import { Bungee_Tint } from "next/font/google";
import { Button } from "@/components/Button";
import { Firststep } from "@/components/Firststep";
import { Secondstep } from "@/components/Secondstep";
import { Thirdstep } from "@/components/Thirdstep";

export default function Home() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    username: "",
    number: "",
    email: "",
    password: "",
    birthday: "",
    image: "",
  });
  const [step, setStep] = useState(0);
  const steps = [Firststep, Secondstep, Thirdstep];
  const StepForm = steps[step];
  const handleNextStep = () => {
    setStep(step + 1);
  };
  const handlePrevStep = () => {
    setStep(step - 1);
  };
  return (
    <div className="flex items-center justify-center h-screen w-full">
      <StepForm
        form={form}
        setForm={setForm}
        handleNextStep={handleNextStep}
        handlePrevStep={handlePrevStep}
      />
    </div>
  );
}
