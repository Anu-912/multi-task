import React from 'react'

export const Button = ({children,disabled}) => {
  return (
    <div >
        <button className="w-51 h-10 text-center bg-black rounded text-white disabled:opacity-50 disabled:" disabled={disabled} >{children}</button>   
    </div>
  )
}
