import React from "react";
import { Logo } from "./Logo";

export const Laststep = () => {
  return (
    <div className="flex ">
      <div className="min-w-120 p-8 bg-white flex flex-col rounded-[8px] space-y-2">
        <Logo />
        <h1 className="text-[26px] font-semibold">You're All Set 🔥</h1>
        <p className="text-[18px] font-medium text-[#8E8E8E]">
          We have received your submission. Thank you!
        </p>
      </div>
    </div>
  );
};
