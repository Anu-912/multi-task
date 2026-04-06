import React from "react";

export const Button = ({ children, disabled, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-51 h-10 text-center bg-black rounded text-white disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      disabled={disabled}
    >
      {children}
    </button>
  );
};
