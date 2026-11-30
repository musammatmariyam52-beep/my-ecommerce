"use client";
import { useState } from "react";

export default function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  autoComplete,
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <div className="relative">
        <label htmlFor={name} className="sr-only">
          {label}
        </label>

        <input
          id={name}
          name={name}
          type={isPassword && show ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={label}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full border-b bg-transparent py-2 text-base outline-none placeholder:text-black/40 ${
            isPassword ? "pr-8" : ""
          } ${
            error ? "border-[#DB4444]" : "border-black/50 focus:border-black"
          }`}
        />

        {/* Password show / hide */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((prev) => !prev)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-black/50 hover:text-black"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {show ? (
                <>
                  <path d="M17.94 17.94A10.1 10.1 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </>
              ) : (
                <>
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </button>
        )}
      </div>

      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-[#DB4444]">
          {error}
        </p>
      )}
    </div>
  );
}