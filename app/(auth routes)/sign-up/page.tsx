"use client";
import css from "./SignUpPage.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/lib/api/clientApi";
import type { ApiError } from "@/lib/api/api";
import { useAuthStore } from "@/lib/store/authStore";
function SignUpPage() {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    setError("");
    setIsLoading(true);

    try {
      const user = await register({ email, password });

      setUser(user);

      router.push("/profile");
    } catch (error) {
      setError(
        (error as ApiError).response?.data.error ?? (error as ApiError).message,
      );
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <main className={css.mainContent}>
        <h1 className={css.formTitle}>Sign up</h1>
        <form className={css.form} action={handleSubmit}>
          <div className={css.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              className={css.input}
              required
            />
          </div>

          <div className={css.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              className={css.input}
              required
            />
          </div>

          <div className={css.actions}>
            <button type="submit" className={css.submitButton}>
              Register
            </button>
          </div>

          {error && <p className={css.error}>Error: {error}</p>}
        </form>
      </main>
    </>
  );
}

export default SignUpPage;
