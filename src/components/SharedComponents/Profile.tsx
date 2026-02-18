"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { Play, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuth();

  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchUserInfo = async () => {
      try {
        setLoading(true);

        //  Fetch user profile info
        const { data: profileData } = await axiosInstance.get("/UserInfo/");

        const userId = profileData?.user_id;

        if (!userId) {
          console.error("No user_id found");
          return;
        }

        //  Fetch user games using user_id
        const { data: gamesData } = await axiosInstance.get(
          `/user-game-info/?user_id=${userId}`
        );

        const results = gamesData?.results || [];

        // 3️ Group by _type
        const games = results.filter((item: any) => item._type === "game");
        const quizzes = results.filter((item: any) => item._type === "quiz");
        const explainers = results.filter((item: any) => item._type === "explainer");

        //  Merge everything into one state (UI unchanged)
        setUserData({
          ...profileData,
          games,
          quizzes,
          explainers,
        });

      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <PrettySignupPrompt />;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-neutral-500">
        Loading your profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 relative rounded-full overflow-hidden">
            <Image
              src={userData?.pikoo_profile_pic || "/default-avatar.png"}
              alt="Profile"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <h1 className="text-lg font-medium text-black">
              {userData?.first_name || user?.displayName}
            </h1>
            <p className="text-sm text-neutral-500">
              @{userData?.user_name}
            </p>
          </div>
        </div>

        {/* Created Content */}
        <div className="space-y-8">
          <h2 className="text-base font-medium text-black">Created by you</h2>

          <Section title="Games" items={userData?.games} />
          <Section title="Quizzes" items={userData?.quizzes} />
          <Section title="Explainers" items={userData?.explainers} />
        </div>
      </div>
    </div>
  );
}

/* =============================
    Preety Not Logged In Page ` kabir Singh
============================= */

function PrettySignupPrompt() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-6">
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-xl p-10 text-center space-y-6">
        
        <div className="mx-auto w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center">
          <Sparkles className="text-indigo-600" size={28} />
        </div>

        <h1 className="text-2xl font-semibold">
          Track Your Creations 
        </h1>

        <p className="text-neutral-600">
          Sign up to track all the games, quizzes, and explainers you create.
          See analytics, performance, and manage everything in one place.
        </p>

        <Link
          href="/signup"
          className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
        >
          Create Free Account
        </Link>

        <p className="text-sm text-neutral-500">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}



function Section({ title, items = [] }: any) {
  if (!items?.length) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-neutral-700">{title}</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item: any, index: number) => (
          <Card key={index} item={item} />
        ))}
      </div>
    </div>
  );
}


function Card({ item }: any) {
  return (
    <div className="border rounded-xl p-4 flex justify-between items-center hover:shadow-md transition">
      

      <Link
        href={item.url}
        target="_blank"
        className="flex items-center gap-2 text-sm text-indigo-600 hover:underline"
      >
        <Play size={16} />
        Play
      </Link>
    </div>
  );
}
