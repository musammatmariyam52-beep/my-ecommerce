"use client";
import { useState } from "react";
import Link from "next/link";
import Field from "./Field";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9]{10,14}$/;

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  }

  const identifier = values.identifier.trim();
  const phone = identifier.replace(/[\s-]/g, "");

  if (!identifier) {
    errors.identifier = "Email or phone number is required";
  } else if (!EMAIL_REGEX.test(identifier) && !PHONE_REGEX.test(phone)) {
    errors.identifier = "Enter a valid email or phone number";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  return errors;
}

export default function SignUpForm() {
  const [values, setValues] = useState({ name: "", identifier: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null); // { type: "success" | "error", text }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      // dummyjson-e user toiri-r simulation (asholei save hoy na)
      const res = await fetch("https://dummyjson.com/users/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: values.name.trim(),
          email: values.identifier.trim(),
          password: values.password,
        }),
      });

      if (!res.ok) throw new Error("Something went wrong. Please try again.");

      setMessage({ type: "success", text: "Account created successfully!" });
      setValues({ name: "", identifier: "", password: "" });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = () => {
    // pore ekhane Google login logic boshbe (jemon NextAuth)
    console.log("Google sign up");
  };

  return (
    <div className="w-full max-w-[370px]">
      <h1 className="text-3xl font-medium tracking-wider md:text-4xl">
        Create an account
      </h1>
      <p className="mt-6 text-base">Enter your details below</p>

      <form onSubmit={handleSubmit} noValidate className="mt-12 space-y-8">
        <Field
          label="Name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />

        <Field
          label="Email or Phone Number"
          name="identifier"
          autoComplete="username"
          value={values.identifier}
          onChange={handleChange}
          error={errors.identifier}
        />

        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />

        {message && (
          <p
            role="status"
            className={`text-sm ${
              message.type === "success" ? "text-green-600" : "text-[#DB4444]"
            }`}
          >
            {message.text}
          </p>
        )}

        <div className="space-y-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-[#DB4444] py-4 font-medium text-white transition hover:bg-[#c23a3a] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="flex w-full items-center justify-center gap-4 rounded border border-black/40 py-4 font-medium transition hover:bg-gray-50"
          >
            {/* Google logo */}
            <svg width="24" height="24" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
            </svg>
            Sign up with Google
          </button>
        </div>
      </form>

      <p className="mt-8 text-center text-base text-black/70">
        Already have account?{" "}
        <Link
          href="/login"
          className="ml-2 border-b border-black/50 pb-1 text-black hover:border-black"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}