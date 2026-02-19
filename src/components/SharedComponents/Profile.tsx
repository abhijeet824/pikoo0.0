"use client";

import { useEffect, useMemo, useState } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { Play, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import LoginPage from "@/app/login/page";

/* =============================
   Types
============================= */

type ProfileData = {
  user_id: string;
  first_name?: string;
  user_name?: string;
  email?: string;
  pikoo_profile_pic?: string;
};

type ContentItem = {
  _type: "game" | "quiz" | "explainer";
  url: string;
};

/* =============================
   Main Component
============================= */

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuth();

  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [results, setResults] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cacheKey = user?.uid ? `profile_${user.uid}` : null;

  /* =============================
     Memoized Grouping
  ============================= */

  const groupedContent = useMemo(() => {
    return {
      games: results.filter((i) => i._type === "game"),
      quizzes: results.filter((i) => i._type === "quiz"),
      explainers: results.filter((i) => i._type === "explainer"),
    };
  }, [results]);

  /* =============================
     Effect
  ============================= */

  useEffect(() => {
    if (!isAuthenticated || !user) return;

    let isMounted = true;

    const loadProfile = async () => {
      try {
        setError(null);

        // Load from session cache instantly
        if (cacheKey) {
          const cached = sessionStorage.getItem(cacheKey);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed?.profile?.user_id === user.uid) {
              if (isMounted) {
                setProfile(parsed.profile);
                setResults(parsed.results || []);
                setLoading(false);
              }
            }
          }
        }

        //  Resolve userId
        let userId = user.uid;
        let backendProfile: any = null;

        if (!userId) {
          const { data } = await axiosInstance.get("/UserInfo/");
          backendProfile = data;
          userId = backendProfile?.user_id;
        }

        if (!userId) {
          throw new Error("No user_id found.");
        }

        //  Fetch user content
        const { data: gamesData } = await axiosInstance.get(
          `/user-game-info/?user_id=${userId}`
        );

        const fetchedResults = gamesData?.results || [];

        // 4 Normalize profile data (Firebase + backend fallback)
        const finalProfile: ProfileData = {
          user_id: userId,
          first_name:
            backendProfile?.first_name || user.displayName || "",
          user_name: backendProfile?.user_name || "",
          email: backendProfile?.email || user.email || "",
          pikoo_profile_pic:
            backendProfile?.pikoo_profile_pic ||
            user.photoURL ||
            "/default-avatar.png",
        };

        if (isMounted) {
          setProfile(finalProfile);
          setResults(fetchedResults);
          setLoading(false);
        }

        //  Replace session cache (background refresh)
        if (cacheKey) {
          sessionStorage.setItem(
            cacheKey,
            JSON.stringify({
              profile: finalProfile,
              results: fetchedResults,
            })
          );
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
        if (isMounted) {
          setError("Failed to load profile.");
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user]);

  /* =============================
     Render States
  ============================= */

  if (!isAuthenticated) {
    return <PrettySignupPrompt />;
  }

  if (loading) {
    return <ProfileSkeleton />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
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
              src={profile?.pikoo_profile_pic || "/default-avatar.png"}
              alt="Profile"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <h1 className="text-lg font-medium text-black">
              {profile?.first_name}
            </h1>
            <p className="text-sm text-neutral-500">
              @{profile?.user_name}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <h2 className="text-base font-medium text-black">
            Created by you
          </h2>

          <Section title="Games" items={groupedContent.games} />
          <Section title="Quizzes" items={groupedContent.quizzes} />
          <Section title="Explainers" items={groupedContent.explainers} />
        </div>
      </div>
    </div>
  );
}

/* =============================
   Skeleton Loader
============================= */

function ProfileSkeleton() {
  return (
    <div className="min-h-screen bg-white animate-pulse">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-neutral-200" />
          <div className="space-y-2">
            <div className="h-4 w-32 bg-neutral-200 rounded" />
            <div className="h-3 w-24 bg-neutral-200 rounded" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-xl bg-neutral-200"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* =============================
   Not Logged In
============================= */

function PrettySignupPrompt() {

  return    <LoginPage/>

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
        </p>

        <Link
          href="/signup"
          className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
        >
          Create Free Account
        </Link>
      </div>
    </div>
  );
}

/* =============================
   Section + Card
============================= */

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
    <Link
      href={item.url}
      target="_blank"
      className="block w-40 aspect-square bg-[#F5F5F5] rounded-2xl 
                 flex items-center justify-center 
                 hover:bg-[#eaeaea] hover:shadow-md 
                 transition-all duration-300 cursor-pointer"
    >
      <Play size={28} color="#737373" />
    </Link>
  );
}


