"use client";

import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function Login() {

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();

      const result = await signInWithPopup(auth, provider);
      
      await fetch("/api/user", {

  method: "POST",

  headers: {
    "Content-Type": "application/json",
  },

  body: JSON.stringify({
    name: result.user.displayName,
    email: result.user.email,
    image: result.user.photoURL,
  }),

});

      console.log(result.user);

      alert("Login Successful");

    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div>
      <h1>Login Page</h1>

      <button onClick={handleGoogleLogin}>
        Login with Google
      </button>
    </div>
  );
}