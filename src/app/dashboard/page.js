"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) {
    return <p>Loading...</p>;
  }
  const becomeCreator = async () => {
    await fetch("/api/become-creator", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email: user.email,
      }),
    });

    alert("You are now a creator");
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <h2>Welcome, {user.displayName}</h2>

      <p>{user.email}</p>

      <button onClick={logout}>Logout</button>

      <button onClick={becomeCreator}>Become Creator</button>
    </div>
  );
}
