"use client";
import React, { useActionState, useState } from "react";
import { Logo } from "./Logo";
import { Textfield } from "./Textfield";
import { Button } from "./Button";
export const Secondstep = ({
  handleNextStep,
  handlePrevStep,
  form,
  setForm,
  errors,
  setErrors,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isEmailValid = (value) => {
    if (value === "") return "Email  can not be empty.";
    if (!/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(value))
      return "Email is not valid.";
  };
  const isNumberValid = (value) => {
    if (value === "") return "Phone number can not be empty.";
    if (!/^[1-9]\d{7}$/.test(value))
      return "Please enter a valid phone number.";
  };
  const isPasswordValid = (value) => {
    if (value === "") return "Password can not be empty.";
    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#~_\-])[A-Za-z\d@$!%*?&^#~_\-]{8,}$/.test(
        value,
      )
    )
      return "Password must include letters, numbers and at least 8 characters.";
  };
  const isSecondPasswordValid = (value) => {
    if (value === "") return "Set password can not be empty.";
    if (value !== form.password)
      return "Passwords do not match. Please try again.";
  };
  const isHavingError = () => {
    return (
      isEmailValid(form.email) ||
      isNumberValid(form.number) ||
      isPasswordValid(form.password) ||
      isSecondPasswordValid(form.secondpassword)
    );
  };
  return (
    <div className="flex flex-col w-120 min-h-[655px] p-8  bg-[#FFF] rounded-[8px]">
      <div className="space-y-2">
        <Logo />
        <h1 className="text-[26px] font-semibold shadow-gray-400">
          Join Us! 😎
        </h1>
        <p className="text-[18px] font-semibold text-gray-400">
          Please provide all current information accurately.
        </p>
      </div>
      <Textfield
        required={true}
        value={form.email}
        onChange={(e) => {
          setForm({ ...form, email: e.target.value });
          setErrors({ ...errors, email: isEmailValid(e.target.value) });
        }}
        label="Email"
        placeholder="placeholder"
        error={errors.email}
      />
      <Textfield
        required={true}
        value={form.number}
        onChange={(e) => {
          setForm({ ...form, number: e.target.value });
          setErrors({ ...errors, number: isNumberValid(e.target.value) });
        }}
        label="Phone number"
        placeholder="placeholder"
        error={errors.number}
      />
      <Textfield
        type={showPassword ? "text" : "password"}
        required={true}
        value={form.password}
        onChange={(e) => {
          setForm({ ...form, password: e.target.value });
          setErrors({ ...errors, password: isPasswordValid(e.target.value) });
        }}
        label="Password"
        placeholder="placeholder"
        error={errors.password}
      />
      <div>
        <Textfield
          type={showPassword ? "text" : "password"}
          required={true}
          value={form.secondpassword}
          onChange={(e) => {
            setForm({ ...form, secondpassword: e.target.value });
            setErrors({
              ...errors,
              secondpassword: isSecondPasswordValid(e.target.value),
            });
          }}
          label="Set password"
          placeholder="placeholder"
          error={errors.secondpassword}
        />
        <button onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? "Hide 🙈" : "Show 👁"}
        </button>
      </div>
      <div className=" flex gap-2 my-10">
        <Button onClick={handlePrevStep}>
          <div className="flex">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.705 7.41L14.295 6L8.295 12L14.295 18L15.705 16.59L11.125 12L15.705 7.41Z"
                fill="#202124"
              />
            </svg>
            Back
          </div>
        </Button>
        <Button onClick={handleNextStep} disabled={isHavingError()}>
          Continue 2/3
        </Button>
      </div>
    </div>
  );
};
