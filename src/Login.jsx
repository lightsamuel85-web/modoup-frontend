
import { GoogleLogin } from "@react-oauth/google";
import logo from "./assets/modoup-logo.jpg";
import React, { useState } from "react";
import "./Login.css";


const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateEmail(value) {
  if (!value.trim()) return "Enter your email address.";
  if (!EMAIL.test(value.trim())) return "Enter a valid email address.";
  return "";
}

function validatePassword(value) {
  if (!value) return "Enter a password.";
  if (value.length < 8) return "Use at least 8 characters.";
  if (!/[a-z]/.test(value) || !/[A-Z]/.test(value) || !/\d/.test(value)) {
    return "Include uppercase, lowercase and a number.";
  }
  return "";
}

function Icon({ name, size = 22 }) {
  return (
    
    <svg className="i" width={size} height={size} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}


function Field({
  name,
  label,
  icon,
  type = "text",
  autoComplete,
  values = {},
  errors = {},
  visible = {},
  handleChange,
  togglePassword
}) {
  const password = type === "password";
  return (
    <div className="field">
      <label className="sr-only" htmlFor={name}>
        {label}
      </label>

    <div className={`input ${(errors || {})[name] ? "has-error" : ""}`}>


        <Icon name={icon} />
        <span className="sep"></span>

        <input
          id={name}
          name={name}
          type={password && visible[name] ? "text" : type}
          placeholder={label}
          value={values?.[name] ?? ""}
          onChange={handleChange}
          autoComplete={autoComplete}
          aria-invalid={!!errors[name]}
          aria-describedby={`${name}-error`}
        />

        {password && (
          <button
            type="button"
            className="eye"
            onClick={() => togglePassword(name)}
            aria-label={visible[name] ? "Hide password" : "Show password"}
          >
            <Icon name={visible[name] ? "eyeOff" : "eye"} />
          </button>
        )}
      </div>

      {errors[name] && (
        <p className="err" id={`${name}-error`} role="alert">
          {errors[name]}
        </p>
      )}
    </div>
  );
}

function Login({ onLoginSuccess, authClient }) {
  const [isLogin, setIsLogin] = useState(false);

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });

  const [errors, setErrors] = useState({});
  const [visible, setVisible] = useState({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  // Switch between login and signup
  function switchForm() {
    setIsLogin(current => !current);
    setErrors({});
    setMessage("");

    setValues({
      name: "",
      email: "",
      password: "",
      confirm: ""
    });
  }

  // Update input values
  function handleChange(e) {
    const { name, value } = e.target;

    setValues(current => ({
      ...current,
      [name]: value
    }));

    setErrors(current => ({
      ...current,
      [name]: ""
    }));
  }

  // Validate the form
  function validateForm() {
    const newErrors = {};

    if (!isLogin && !values.name.trim()) {
      newErrors.name = "Enter your full name.";
    }

    const emailError = validateEmail(values.email);

    if (emailError) {
      newErrors.email = emailError;
    }

    if (isLogin) {
      if (!values.password) {
        newErrors.password = "Enter your password.";
      }
    } else {
      const passwordError = validatePassword(values.password);

      if (passwordError) {
        newErrors.password = passwordError;
      }

      if (!values.confirm) {
        newErrors.confirm = "Confirm your password.";
      } else if (values.confirm !== values.password) {
        newErrors.confirm = "Passwords don't match.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Connect to backend authentication
  async function handleSubmit(e) {
    e.preventDefault();

    if (busy || !validateForm()) return;

    setMessage("");
    setBusy(true);

    try {
      const action = isLogin ? "login" : "signup";

      if (!authClient || typeof authClient[action] !== "function") {
        throw new Error(
          "Authentication is not connected yet. Your backend developer needs to connect it."
        );
      }

      const result = await authClient[action](
        isLogin
          ? {
              email: values.email,
              password: values.password
            }
          : values
      );

      if (isLogin) {
        setMessage("");
        onLoginSuccess?.(result);
      } else {
        setMessage("Account created successfully. You can now log in.");

        setIsLogin(true);

        setValues({
          name: "",
          email: values.email,
          password: "",
          confirm: ""
        });
      }
    } catch (error) {
      setMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

// FORGOT PASSWORD
async function handleForgotPassword() {
  const email = values.email.trim();

  if (!email) {
    setMessage("Enter your email address first.");
    return;
  }

  if (!authClient?.forgotPassword) {
    setMessage("Forgot password is not connected.");
    return;
  }

  setBusy(true);
  setMessage("");

  try {
    const result = await authClient.forgotPassword({ email });

    setMessage(
      typeof result === "string"
        ? result
        : "Check your email for password reset instructions."
    );
  } catch (error) {
    setMessage(error.message || "Password recovery failed.");
  } finally {
    setBusy(false);
  }
}
  // Google sign-in
async function handleGoogle() {
  console.log(
  "Google Client ID loaded:",
  Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID)
);
  if (!window.google?.accounts?.id) {
    setMessage("Google sign-in is still loading. Please try again.");
    return;
  }


  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  if (!clientId) {
    setMessage("Google Client ID has not been configured.");
    return;
  }

  window.google.accounts.id.initialize({
    client_id: clientId,

    callback: async (response) => {
      if (!response.credential) {
        setMessage("Google did not provide a sign-in token.");
        return;
      }

      setBusy(true);
      setMessage("");

      try {
        const result = await authClient.googleSignIn(
          response.credential
        );

        onLoginSuccess?.(result);
      } catch (error) {
        setMessage(error.message || "Google sign-in failed.");
      } finally {
        setBusy(false);
      }
    },
  });

  window.google.accounts.id.prompt();
}

// Password visibility
function togglePassword(name) {
  setVisible(current => ({
    ...current,
    [name]: !current[name]
  }));
}

return (
    <div className="login-page page">

      {/* SVG ICONS */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <symbol id="user" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
        </symbol>

        <symbol id="mail" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </symbol>

        <symbol id="lock" viewBox="0 0 24 24">
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 018 0v3" />
        </symbol>

        <symbol id="eye" viewBox="0 0 24 24">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </symbol>

        <symbol id="eyeOff" viewBox="0 0 24 24">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
          <path d="M4 4l16 16" />
        </symbol>

        <symbol id="arrow" viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </symbol>
      </svg>

      {/* LEFT SIDE */}
      <section className="hero">

        <div className="brand hero__brand">
          <img src={logo} className="brand__mark" alt="Modo Up" />
          <span>Modo Up</span>
        </div>

        <h1 className="hl">
          Make your <br />
          <em>next</em> move.
        </h1>

        <p className="sub">
          Learn new skills. Build with others. Level up together.
        </p>
           <div className="bar"></div>

        
<img src={logo} alt="modoup-logo.jpg"  className="modo-logo"  />

     

        <ul className="tagline">
          <li>Learn</li>
          <li>Connect</li>
          <li>Compete</li>
          <li>Grow</li>
        </ul>



      </section>

      {/* RIGHT SIDE */}
      <section className="auth">

        <div className={`flip ${isLogin ? "is-login" : ""}`}>

          {/* SIGNUP */}
          <div className="face face--front">

            <div className="brand">
              <img src={logo} className="brand__mark" alt="Modo Up" />
              <span>Modo Up</span>
            </div>

            <h2>Create your account</h2>

            <p className="lede">
              Join a community of learners, builders and dreamers.
            </p>

            <form className="form" onSubmit={handleSubmit} noValidate>
             <Field
               name="name"
               label="Full name"
               icon="user"
               autoComplete="name"
               values={values}
               errors={errors}
               visible={visible}
               handleChange={handleChange}
               togglePassword={togglePassword}
             />
             <Field
               name="email"
               label="Email address"
               icon="mail"
               type="email"
               autoComplete="email"
               values={values}
               errors={errors}
               visible={visible}
               handleChange={handleChange}
               togglePassword={togglePassword}
              />

            <Field
               name="password"
               label="Password"
               icon="lock"
               type="password"
               autoComplete="new-password"
               values={values}
               errors={errors}
               visible={visible}
               handleChange={handleChange}
               togglePassword={togglePassword}
               />
               
               <Field
                 name="confirm"
                 label="Confirm password"
                 icon="lock"
                 type="password"
                 autoComplete="new-password"
                 values={values}
                 errors={errors}
                 visible={visible}
                 handleChange={handleChange}
                 togglePassword={togglePassword}
                  />

              {!isLogin && (
                <button
                  className="btn btn--primary"
                  type="submit"
                  disabled={busy}
                >
                  Create Account <Icon name="arrow" size={20} />
                </button>
              )}

              {!isLogin && (
                <>
                  <p className="err err--form" role="alert">
                    {message}
                  </p>

                  <div className="or">
                    <span>OR</span>
                  </div>

                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={handleGoogle}
                    disabled={busy}
                  >
                    Continue with Google
                  </button>

                  <p className="switch">
                    Already have an account?{" "}
                    <button type="button" onClick={switchForm}>
                      Log in
                    </button>
                  </p>
                </>
              )}

            </form>
          </div>

          {/* LOGIN */}
          <div className="face face--back">

            <div className="brand">
              <img src={logo} className="brand__mark" alt="Modo Up" />
              <span>Modo Up</span>
            </div>

            <h2>Welcome back</h2>

            <p className="lede">
              Log in to pick up where you left off.
            </p>

            <form className="form" onSubmit={handleSubmit} noValidate>

              <Field
                name="email"
                label="Email address"
                icon="mail"
                type="email"
                autoComplete="email"
              values={values}
              errors={errors}
              visible={visible}
              handleChange={handleChange}
              togglePassword={togglePassword}

                />

              <Field
              
                 name="password"
                 label="Password"
                 icon="lock"
                 type="password"
                 autoComplete="current-password"
                 values={values}
                 errors={errors}
                 visible={visible}
                 handleChange={handleChange}
                 togglePassword={togglePassword}

              />

              <div className="forgot">

                <label className="remember">
                  <input type="checkbox" name="remember" />
                  Remember me
                </label>

              <button
               type="button"
               onClick={handleForgotPassword}
               disabled={busy}
             >
               Forgot password?
             </button>

              </div>

              {isLogin && (
                <button
                  className="btn btn--primary"
                  type="submit"
                  disabled={busy}
                >
                  Log In <Icon name="arrow" size={20} />
                </button>
              )}

              {isLogin && (
                <>
                  <p className="err err--form" role="alert">
                    {message}
                  </p>

                  <div className="or">
                    <span>OR</span>
                  </div>


                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={handleGoogle}
                    disabled={busy}
                  >
                    Continue with Google
                  </button>

                  <p className="switch">
                    Don't have an account?{" "}
                    <button type="button" onClick={switchForm}>
                      Create an account
                    </button>
                  </p>
                </>
              )}

            </form>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Login;
