"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");
    
    if (!user) {
      router.push("/login");
      return;
    }

    const userData = JSON.parse(user);
    
    if (userData.role === "ORGANIZER") {
      router.push("/dashboard/organizer");
    } else if (userData.role === "STUDENT") {
      router.push("/dashboard/student");
    } else {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">
      <p className="text-white/50">Redirecting...</p>
    </div>
  );
}
