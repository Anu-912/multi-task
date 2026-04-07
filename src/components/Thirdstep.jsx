"use client";
import React, { useActionState, useState } from "react";
import { Logo } from "./Logo";
import { Textfield } from "./Textfield";
import { Button } from "./Button";
import { Imagefield } from "./Imagefield";

export const Thirdstep = ({
  handlePrevStep,
  form,
  setForm,
  errors,
  setErrors,
}) => {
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
          setForm({ ...form, birthday: e.target.value });
        }}
        label="Date of birth"
        placeholder="--/--/--"
      />
      <Imagefield
        required={true}
        value={form.image}
        onChange={(e) => {
          setForm({ ...form, image: e.target.value });
        }}
        label="Profile image "
      />

      <div className=" flex gap-2 my-10">
        <Button onClick={handlePrevStep}>Prev</Button>
        <Button onClick={handleNextStep} disabled={isHavingError()}>
          Continue
        </Button>
      </div>
    </div>
  );
};
