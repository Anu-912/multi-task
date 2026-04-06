
import React, { } from 'react'

export const Textfield = ({label,placeholder,value,onChange,error,type="text", required = false}) => {
   
  return (
    <div className='space-y-2 flex flex-col '>
        <label className='font-semibold text-[14px] flex ' htmlFor="">{label} {required && < span className='text-red-500 font-semibold text-[14px]'>*</span> } </label>
        <input className={` w-full h-11 rounded-lg border border-[#CBD5E1] p-3 items-center flex ${error ? "border-[#E14942]" : "border-[#CBD5E1]"}`} 
         value={value} onChange={onChange} type={type} placeholder={placeholder} />
        {error && <p className='text-sm text-[#E14942] text-[14px]'>{error}</p>}
    </div>
  );
}
