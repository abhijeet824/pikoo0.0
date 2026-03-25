// app/login/page.tsx

"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { identifyUser, signUpUser, trackEvent } from "@/lib/mixpanel";

export default function LoginPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Debug logs
  useEffect(() => {
    console.log("LoginPage: user =", user);
    console.log("LoginPage: loading =", loading);
    console.log("LoginPage: isLoggingIn =", isLoggingIn);
  }, [user, loading, isLoggingIn]);

  useEffect(() => {
    if (user && !loading && !isLoggingIn) {
      console.log("LoginPage: User authenticated, redirecting to /");
      router.push("/");
    }
  }, [user, loading, isLoggingIn, router]);

  // Show loading spinner while checking auth state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <svg
            className="animate-spin h-8 w-8 text-black"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <p className="text-sm text-gray-500">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      {/* Soft Neutral Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gray-50 rounded-full filter blur-[100px] opacity-70"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gray-100 rounded-full filter blur-[100px] opacity-70"></div>

      {/* Subtle Dot Grid */}
      <div
        className="absolute inset-0 z-0 opacity-[0.4]"
        style={{
          backgroundImage: "radial-gradient(#e5e7eb 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      ></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        <div className="bg-white/70 backdrop-blur-2xl border border-gray-200 p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] text-center">
          {/* Logo Brand Icon */}
          <div className="mb-8 flex justify-center">
            <div className="w-16 h-16 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm">
              <svg viewBox="0 0 24 24" className="w-10 h-10">
                <path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill="black"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-4xl font-extrabold text-black mb-3 tracking-tight">
            Welcome to <span className="text-black">Pikoo</span>
          </h1>
          <p className="text-gray-500 mb-10 text-lg">
            Turn your idea into game
          </p>

          <button
            onClick={async () => {
              setIsLoggingIn(true);
              try {
                const user = await signInWithGoogle();

                if (user) {
                  const nameParts = user.displayName?.split(" ") || [];
                  const firstName = nameParts[0] || "";
                  const lastName = nameParts.slice(1).join(" ") || "";

                  const seenKey = `pikoo_seen_${user.uid}`;
                  const isNewUser = !localStorage.getItem(seenKey);

                  const userProperties = {
                    $name: user.displayName,
                    $email: user.email,
                    firebase_uid: user.uid,
                    first_name: firstName,
                    last_name: lastName,
                    photo_url: user.photoURL,
                  };

                  if (isNewUser) {
                    localStorage.setItem(seenKey, "1");
                    signUpUser(user.uid, userProperties);
                    trackEvent("User Signed Up", {
                      method: "google",
                      email: user.email,
                      display_name: user.displayName,
                      first_name: firstName,
                      last_name: lastName,
                      source: "login_page",
                    });
                  } else {
                    identifyUser(user.uid, userProperties);
                    trackEvent("User Logged In", {
                      method: "google",
                      email: user.email,
                      source: "login_page",
                    });
                  }
                }

                router.push("/");
              } catch (error) {
                console.error("Login failed:", error);

                // ✅ Track login failure
                trackEvent("User Sign Up Failed", {
                  method: "google",
                  error:
                    error instanceof Error ? error.message : "Unknown error",
                  source: "login_page",
                });
              } finally {
                setIsLoggingIn(false);
              }
            }}
            disabled={loading || isLoggingIn}
            className="group relative w-full flex items-center cursor-pointer justify-center gap-3 px-6 py-4 font-semibold text-gray-700 transition-all duration-300 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 hover:border-gray-300 hover:shadow-md active:scale-[0.98] disabled:opacity-50"
          >
            {isLoggingIn ? (
              <div className="flex items-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-black"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>Signing in...</span>
              </div>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z"
                  />
                </svg>
                <span>Continue with Google</span>
              </>
            )}
          </button>

          <p className="text-gray-500 mb-5 mt-5 text-sm">
            Before using this app, you can review Pikoo AI's{" "}
            <a
              href="privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline hover:text-blue-600"
            >
              Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="terms-and-services"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline hover:text-blue-600"
            >
              Terms & Services
            </a>
            .
          </p>

          <div className="mt-10 pt-8 border-t border-gray-100">
            <div className="flex justify-center gap-4 text-gray-400">
              <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Secure Auth
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-8 text-gray-400 text-sm font-medium">
        Built by <span className="text-black">Pikoo AI</span> • 2026
      </div>
    </div>
  );
}
