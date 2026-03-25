// components/AuthModal.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import axiosInstance from '@/lib/axiosInstance';
import { identifyUser, signUpUser, trackEvent } from '@/lib/mixpanel';

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { signInWithGoogle, loading } = useAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  /**
   * Send user data to backend after Google sign-in
   */
  const sendGoogleSignInToBackend = async (user: any) => {
    try {
      // Get IP address
      let ipAddress = "unknown";
      try {
        const ipResponse = await fetch("https://api.ipify.org?format=json");
        const ipData = await ipResponse.json();
        ipAddress = ipData.ip;
      } catch (ipError) {
        console.error("AuthModal: Failed to fetch IP:", ipError);
      }

      console.log('AuthModal: Sending user data to backend...');

      // Send to backend
      await axiosInstance.post("/signin-google/", {
        firebase_uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        ip_address: ipAddress,
      });
      
      console.log("AuthModal: User info sent to backend successfully");
    } catch (error) {
      console.error("AuthModal: Failed to send user info to backend:", error);
      // Don't throw - allow sign-in to continue even if backend fails
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const user = await signInWithGoogle();
      
      if (user) {
        const nameParts = user.displayName?.split(' ') || [];
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ') || '';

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
          localStorage.setItem(seenKey, '1');
          signUpUser(user.uid, userProperties);
          trackEvent('User Signed Up', {
            method: 'google',
            email: user.email,
            display_name: user.displayName,
            first_name: firstName,
            last_name: lastName,
          });
        } else {
          identifyUser(user.uid, userProperties);
          trackEvent('User Logged In', {
            method: 'google',
            email: user.email,
          });
        }
        
        // Send user data to backend
        sendGoogleSignInToBackend(user).catch((err) => {
          console.error("AuthModal: Backend sync failed but continuing:", err);
        });
      }
      
      onClose(); // Close modal on success
    } catch (error) {
      console.error('AuthModal: Login failed:', error);
      
      // ✅ Track login failure
      trackEvent('User Sign Up Failed', {
        method: 'google',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 overflow-hidden">
          {/* Backdrop with dark overlay for focus */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"
          />

          {/* Modal Card Container */}
          <motion.div
            initial={{ scale: 0.98, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0, y: 10 }}
            className="relative w-full max-w-md bg-white border border-gray-200 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden"
          >
            {/* Soft Gray Accents inside the Modal */}
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-gray-50 rounded-full filter blur-[80px] opacity-70 pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-gray-100 rounded-full filter blur-[80px] opacity-70 pointer-events-none"></div>
            <div className="absolute inset-0 z-0 opacity-[0.3] pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>

            <div className="relative z-10 p-10 text-center">
              {/* Logo Brand Icon */}
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm">
                   <svg viewBox="0 0 24 24" className="w-10 h-10">
                     <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="black" />
                   </svg>
                </div>
              </div>

              <h2 className="text-3xl font-extrabold text-black mb-2 tracking-tight">
                Join <span className="text-black underline decoration-gray-200 underline-offset-4">Pikoo</span> for Free
              </h2>
              <p className="text-gray-500 mb-8 text-lg">
                Join now to turn your ideas into games and save your progress.
              </p>

              <button
                onClick={handleLogin}
                disabled={loading || isLoggingIn}
                className="group relative w-full cursor-pointer flex items-center justify-center gap-3 px-6 py-4 font-semibold text-gray-700 transition-all duration-300 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 hover:border-gray-300 hover:shadow-md active:scale-[0.98] disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <div className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-black" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Signing in...</span>
                  </div>
                ) : (
                  <>
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3-2.84z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" />
                    </svg>
                    <span className="text-sm">Continue with Google</span>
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
                </a>.
              </p>

              {/* <button
                onClick={onClose}
                className="mt-6 text-xs font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-[0.2em]"
              >
                Maybe Later
              </button> */}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}