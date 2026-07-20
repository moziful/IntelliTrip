"use client";

import React, { createContext, useContext } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const AuthContext = createContext({
  user: null,
  isPending: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
  demoLogin: async () => {},
  refreshSession: async () => {},
});

export function AuthProvider({ children }) {
  const { data: session, isPending, refetch } = authClient.useSession();
  const router = useRouter();

  const login = async (email, password) => {
    return await authClient.signIn.email({
      email,
      password,
      callbackURL: "/",
    });
  };

  const register = async (name, email, password, image) => {
    return await authClient.signUp.email({
      email,
      password,
      name,
      image: image || undefined,
      callbackURL: "/",
    });
  };

  const logout = async () => {
    try {
      await authClient.signOut({
        callbackURL: "/login",
      });
    } catch (err) {
      console.error("Error during signOut:", err);
    }
    router.refresh();
  };

  const demoLogin = async () => {
    const demoEmail = "demo@intellitrip.com";
    const demoPassword = "DemoPassword123!";
    
    try {
      // Attempt login
      const res = await authClient.signIn.email({
        email: demoEmail,
        password: demoPassword,
        callbackURL: "/",
      });
      return res;
    } catch (err) {
      // If login fails (user probably not registered yet), sign them up automatically
      try {
        await authClient.signUp.email({
          email: demoEmail,
          password: demoPassword,
          name: "Demo Explorer",
        });
        // Login after sign-up
        return await authClient.signIn.email({
          email: demoEmail,
          password: demoPassword,
          callbackURL: "/",
        });
      } catch (signUpErr) {
        throw new Error("Failed to initialize Demo Account. Please try credentials login.");
      }
    }
  };

  // Re-fetches the session from the server so the latest role from MongoDB
  // is reflected immediately without a full page reload.
  const refreshSession = async () => {
    if (typeof refetch === "function") {
      await refetch();
    }
    router.refresh();
  };

  // Role is read directly from the session (stored in MongoDB by Better-Auth).
  const activeUser = session?.user
    ? { ...session.user, role: session.user.role || "user" }
    : null;

  return (
    <AuthContext.Provider
      value={{
        user: activeUser,
        isPending,
        login,
        register,
        logout,
        demoLogin,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
