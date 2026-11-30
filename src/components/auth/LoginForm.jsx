"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux"; // 🔴 REDUX
import { setUser } from "@/redux/authSlice"; // 🔴 REDUX
import Field from "./Field";

function validate(values) {
  const errors = {};

  if (!values.identifier.trim()) {
    errors.identifier = "Email or phone number is required";
  }
  if (!values.password) {
    errors.password = "Password is required";
  }

  return errors;
}

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch(); // 🔴 REDUX

  const [values, setValues] = useState({ identifier: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: values.identifier.trim(),
          password: values.password,
          expiresInMins: 30,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid credentials");

      dispatch(setUser(data)); // 🔴 REDUX: user store-e save
      router.push("/"); // login hole Home-e jabe
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[370px]">
      <h1 className="text-3xl font-medium tracking-wider md:text-4xl">
        Log in to Exclusive
      </h1>
      <p className="mt-6 text-base">Enter your details below</p>

      <form onSubmit={handleSubmit} noValidate className="mt-12 space-y-8">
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
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />

        {serverError && (
          <p role="alert" className="text-sm text-[#DB4444]">
            {serverError}
          </p>
        )}

        <div className="flex items-center justify-between gap-4">
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white transition hover:bg-[#c23a3a] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>

          <Link
            href="/forgot-password"
            className="text-base text-[#DB4444] hover:underline"
          >
            Forget Password?
          </Link>
        </div>
      </form>
    </div>
  );
}