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
});

export function AuthProvider({ children }) {
  const { data: session, isPending } = authClient.useSession();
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
    await authClient.signOut({
      callbackURL: "/login",
    });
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

  return (
    <AuthContext.Provider
      value={{
        user: session?.user || null,
        isPending,
        login,
        register,
        logout,
        demoLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
