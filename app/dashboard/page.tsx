"use client";

import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useRouter } from "next/navigation";

const Dashboard = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, router, loading]);

  if (loading) return <p>Loading.......</p>;
  if (!user) return <p>Redirecting...</p>;

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Welcome {user.email} 🎉</h1>
    </div>
  );
};

export default Dashboard;
