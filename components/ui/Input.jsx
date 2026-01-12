import React from "react";

const Input = React.forwardRef(function Input(
  { type = "text", className = "", ...props },
  ref
) {
  return (
    <input
      ref={ref}
      type={type}
      className={`flex h-10 w-full rounded-md border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-800 px-3 py-2 text-base md:text-sm
        text-gray-900! font-bold dark:text-gray-100
        placeholder-gray-400 dark:placeholder-gray-500
        focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}`}
      {...props}
    />
  );
});

export default Input;
