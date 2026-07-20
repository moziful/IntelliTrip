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
    if (typeof window !== "undefined") {
      localStorage.removeItem("intellitrip_demo_role");
    }
    setCustomRole(null);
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

  const [customRole, setCustomRole] = React.useState(null);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("intellitrip_demo_role");
      if (saved) setCustomRole(saved);
    }
  }, []);

  const updateRole = (newRole) => {
    setCustomRole(newRole);
    if (typeof window !== "undefined") {
      localStorage.setItem("intellitrip_demo_role", newRole);
    }
  };

  const activeUser = session?.user 
    ? { ...session.user, role: customRole || session.user.role || "user" }
    : customRole 
      ? {
          id: customRole === "admin" ? "demo-admin-id" : customRole === "organizer" ? "demo-organizer-id" : "demo-user-id",
          name: `Demo ${customRole.charAt(0).toUpperCase() + customRole.slice(1)}`,
          email: `${customRole}@demo.intellitrip.com`,
          role: customRole,
          image: null,
        }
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
        updateRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
