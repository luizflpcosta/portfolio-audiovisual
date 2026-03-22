import React from 'react';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyles = "px-6 py-2 rounded-full font-medium transition-transform hover:scale-105 cursor-pointer";
  
  const variants = {
    primary: "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg",
    outline: "bg-transparent border border-gray-400 text-white hover:bg-white/10 backdrop-blur-sm"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}