"use client";
import { Firststep } from "@/components/Firststep";
import { Laststep } from "@/components/Laststep";
import { Secondstep } from "@/components/Secondstep";
import { Thirdstep } from "@/components/Thirdstep";
import { useEffect, useState } from "react";

export default function Home() {
  const [step, setStep] = useState(0);

  const [form, setForm] = useState(null);

  const [errors, setErrors] = useState({
    firstname: "",
    lastname: "",
    username: "",
    email: "",
    password: "",
    number: "",
    birthday: "",
    image: "",
    secondpassword: "",
  });
  useEffect(() => {
    if (form !== null) {
      localStorage.setItem("form", JSON.stringify(form));
    } else {
      const storedForm = JSON.parse(localStorage.getItem("form"));
      if (storedForm) {
        setForm(storedForm);
      } else {
        setForm({
          firstname: "",
          lastname: "",
          username: "",
          email: "",
          password: "",
          number: "",
          birthday: "",
          image: "",
          secondpassword: "",
        });
      }
    }
  }, [form]);
  const steps = [Firststep, Secondstep, Thirdstep, Laststep];

  const handleNextStep = () => {
    setStep(step + 1);
  };
  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const StepForm = steps[step];
  if (!form) return null;

  return (
    <div className="w-full h-screen flex justify-center items-center bg-[#f4f4f4]">
      <StepForm
        errors={errors}
        setErrors={setErrors}
        form={form}
        setForm={setForm}
        handleNextStep={handleNextStep}
        handlePrevStep={handlePrevStep}
      />
    </div>
  );
}
