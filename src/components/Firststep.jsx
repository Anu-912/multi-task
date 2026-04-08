"use client";
import React, { useState } from "react";
import { Logo } from "./Logo";
import { Textfield } from "./Textfield";
import { Button } from "./Button";

export const Firststep = ({
  handleNextStep,
  form,
  setForm,
  errors,
  setErrors,
}) => {
  const isFirstnameValid = (value) => {
    if (value === "") return "First name can not be empty.";
    if (!/^[A-Za-z-]+$/.test(value))
      return "First name cannot contain special characters or numbers.";
  };
  const isLastnameValid = (value) => {
    if (value === "") return "Last name cannot be empty...";
    if (!/^[A-Za-z-]+$/.test(value))
      return "Last name cannot contain special characters or numbers.";
  };
  const isUsernameValid = (value) => {
    if (value === "") return "Username name cannot be empty...";
    if (!/^[a-z0-9-_.]+$/.test(value))
      return "Username can only contain lowercase letters and digits only";
  };
  const isHavingError = () => {
    return (
      isFirstnameValid(form.firstname) ||
      isLastnameValid(form.lastname) ||
      isUsernameValid(form.username)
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
        value={form.firstname}
        onChange={(e) => {
          setForm({ ...form, firstname: e.target.value });
          setErrors({ ...errors, firstname: isFirstnameValid(e.target.value) });
        }}
        label="First name"
        placeholder="placeholder"
        error={errors.firstname}
      />
      <Textfield
        required={true}
        value={form.lastname}
        onChange={(e) => {
          setForm({ ...form, lastname: e.target.value });
          setErrors({ ...errors, lastname: isLastnameValid(e.target.value) });
        }}
        label="Last name"
        placeholder="placeholder"
        error={errors.lastname}
      />
      <Textfield
        required={true}
        value={form.username}
        label="Username"
        placeholder="placeholder"
        onChange={(e) => {
          setForm({ ...form, username: e.target.value });
          setErrors({ ...errors, username: isUsernameValid(e.target.value) });
        }}
        error={errors.username}
      />
      <div className=" flex gap-2 my-10">
        <Button onClick={handleNextStep} disabled={isHavingError()}>
          Continue 1/3
        </Button>
      </div>
    </div>
  );
};
