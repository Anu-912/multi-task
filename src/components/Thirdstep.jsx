"use client";
import React, { useActionState, useState } from "react";
import { Logo } from "./Logo";
import { Textfield } from "./Textfield";
import { Button } from "./Button";
import { Imagefield } from "./Imagefield";

export const Thirdstep = ({
  handleNextStep,
  handlePrevStep,
  form,
  setForm,
  errors,
  setErrors,
}) => {
  const isBirthdayValid = (value) => {
    if (value === "") return "Date of birth can not be empty.";
  };
  const isImagevalid = (value) => {
    if (value === "") return "Profile image can not be empty.";
  };
  const isHavingError = () => {
    return isBirthdayValid(form.birthday) || isImagevalid(form.image);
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
        type="date"
        required={true}
        value={form.birthday}
        onChange={(e) => {
          setErrors({ ...errors, birthday: isBirthdayValid(e.target.value) });
          setForm({ ...form, birthday: e.target.value });
        }}
        label="Date of birth"
        placeholder="--/--/--"
      />
      <Imagefield
        value={form.image}
        onChange={(e) => {
          const imageValue = URL.createObjectURL(e.target.files[0]);
          setErrors({ ...errors, image: isImagevalid(e.target.value) });
          setForm({ ...form, image: imageValue });
        }}
        onCancel={() => {
          setForm({ ...form, image: "" });
        }}
        required={true}
        label="Profile image "
      />

      <div className=" flex gap-2 my-10">
        <Button onClick={handlePrevStep}>Prev</Button>
        <Button onClick={handleNextStep} disabled={isHavingError()}>
          Continue 3/3
        </Button>
      </div>
    </div>
  );
};
