import { useState, useEffect } from "react";
import { loginLocalUser, registerLocalUser } from "../storage";
import styles from "./AuthModal.module.css";

export default function AuthModal({ onSuccess, onClose }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const res =
      mode === "login"
        ? loginLocalUser({ email, password })
        : registerLocalUser({ name, email, password });

    if (!res.ok) {
      setError(res.error);
      return;
    }

    onSuccess(res.user);
  }

  return (
    <dialog className={styles.backdrop} open aria-modal="true" aria-labelledby="auth-title">
      <button
        type="button"
        className={styles.backdropDismiss}
        onClick={onClose}
        aria-label="Close login modal"
        tabIndex={-1}
      />

      <div className={styles.modal}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close login modal"
        >
          &#x2715;
        </button>

        <div className={styles.header}>
          <p className={styles.eyebrow}>Saffron &amp; Spoon</p>
          <h2 id="auth-title" className={styles.title}>
            {mode === "login" ? "Welcome back, Chef" : "Join the Kitchen"}
          </h2>
          <p className={styles.subtitle}>
            {mode === "login"
              ? "Sign in to access your kitchen profile & saved recipes."
              : "Create a free local account to personalize your recipe box."}
          </p>
        </div>

        <div className={styles.tabs} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            className={`${styles.tab} ${mode === "login" ? styles.tabActive : ""}`}
            onClick={() => switchMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            className={`${styles.tab} ${mode === "signup" ? styles.tabActive : ""}`}
            onClick={() => switchMode("signup")}
          >
            Sign Up
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {mode === "signup" && (
            <label className={styles.field}>
              <span>Chef Name</span>
              <input
                type="text"
                placeholder="e.g. Anirban"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
            </label>
          )}

          <label className={styles.field}>
            <span>Email Address</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </label>

          <label className={styles.field}>
            <span>Password</span>
            <input
              type="password"
              placeholder="Minimum 4 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={4}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </label>

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={styles.submitBtn}>
            {mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>
      </div>
    </dialog>
  );
}
