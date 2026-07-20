"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/Dashboard/DashboardLayout";
import TravellerOverview from "@/components/Dashboard/Traveller/TravellerOverview";
import OrganizerOverview from "@/components/Dashboard/Organizer/OrganizerOverview";
import AdminOverview from "@/components/Dashboard/Admin/AdminOverview";

export default function DashboardPage() {
  const { user, isPending } = useAuth();
  const router = useRouter();

  if (isPending) {
    return (
      <div className="flex-1 flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-xs font-bold text-violet-500/60">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    router.push("/login");
    return null;
  }

  const role = user.role || "user";

  const renderOverview = () => {
    switch (role) {
      case "admin":
        return <AdminOverview user={user} />;
      case "organizer":
        return <OrganizerOverview user={user} />;
      default:
        return <TravellerOverview user={user} />;
    }
  };

  return (
    <DashboardLayout>
      {renderOverview()}
    </DashboardLayout>
  );
}
