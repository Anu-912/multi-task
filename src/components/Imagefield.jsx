import React from "react";

export const Imagefield = ({
  label,
  value,
  onChange,
  error,

  required = false,
}) => {
  return (
    <div className="space-y-2 flex flex-col ">
      <label className="font-semibold text-[14px] flex " htmlFor="">
        {label}{" "}
        {required && (
          <span className="text-red-500 font-semibold text-[14px]">*</span>
        )}{" "}
      </label>
      <div className="flex-col h-45 bg-[#8787870d] rounded-sm flex items-center justify-center gap-2">
        <input
        {value ? ()}
        onChange={onChange}
          className="absolute w-full h-full opacity-0 cursor-pointer"
          type="file"
          accept="image/*"
        />

        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 14C0 6.26801 6.26801 0 14 0C21.732 0 28 6.26801 28 14C28 21.732 21.732 28 14 28C6.26801 28 0 21.732 0 14Z"
            fill="white"
          />
          <path
            d="M17.5 10.5V17.5H10.5V10.5H17.5ZM17.5 9.5H10.5C9.95 9.5 9.5 9.95 9.5 10.5V17.5C9.5 18.05 9.95 18.5 10.5 18.5H17.5C18.05 18.5 18.5 18.05 18.5 17.5V10.5C18.5 9.95 18.05 9.5 17.5 9.5ZM15.07 13.93L13.57 15.865L12.5 14.57L11 16.5H17L15.07 13.93Z"
            fill="#202124"
          />
        </svg>
        <p className="text-[14px] font-semibold text-black">Add image</p>
      </div>
      {error && <p className="text-sm text-[#E14942] text-[14px]">{error}</p>}
    </div>
  );
};
