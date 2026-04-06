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
}) => {
  const isEmailValid = () => {
    if (form.email === "") return "Email  can not be empty.";
    if (!/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(form.email))
      return "Email is not valid.";
  };
  const isNumberValid = () => {
    if (form.number === "") return "Phone number can not be empty.";
    if (!/^[1-9]\d{7}$/.test(form.number))
      return "Please enter a valid phone number.";
  };
  const isPasswordValid = () => {
    if (form.password === "") return "Password can not be empty.";
    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#~_\-])[A-Za-z\d@$!%*?&^#~_\-]{8,}$/.test(
        form.password,
      )
    )
      return "Password must include letters, numbers and at least 8 characters.";
  };
  const isHavingError = () => {
    return isEmailValid() || isNumberValid() || isPasswordValid();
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
        }}
        label="Email"
        placeholder="placeholder"
        error={isEmailValid()}
      />
      <Textfield
        required={true}
        value={form.number}
        onChange={(e) => {
          setForm({ ...form, number: e.target.value });
        }}
        label="Phone number"
        placeholder="placeholder"
        error={isNumberValid()}
      />
      <Textfield
        required={true}
        value={form.password}
        onChange={(e) => {
          setForm({ ...form, password: e.target.value });
        }}
        label="Password"
        placeholder="placeholder"
        error={isPasswordValid()}
      />
      <div className=" flex gap-2 my-10">
        <Button onClick={handlePrevStep}>Prev</Button>
        <Button onClick={handleNextStep} disabled={isHavingError()}>
          Next
        </Button>
      </div>
    </div>
  );
};
