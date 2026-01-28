"use client";

import { useMemo, useState } from "react";
import { ChatKit, useChatKit } from "@openai/chatkit-react";

const DJANGO_SESSION_URL = "https://backend.pikoo.ai/api/chatkit/session/";

function getOrCreateUserId() {
  // Stable ID so sessions don't reset every reload
  const key = "chatkit_user_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = `anon_${crypto.randomUUID()}`;
    localStorage.setItem(key, id);
  }
  return id;
}

export default function Page() {
  const user = useMemo(() => getOrCreateUserId(), []);
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState<string>("idle");

  const { control } = useChatKit({
    api: {
      async getClientSecret() {
        // ✅ This function must return the secret STRING
        setStatus("fetching client_secret…");
        console.log("🔵 ChatKit getClientSecret() → calling Django", { user });

        const res = await fetch(DJANGO_SESSION_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user }),
        });

        const text = await res.text();
        console.log("🟡 Django raw:", res.status, text);

        if (!res.ok) {
          setStatus(`django error ${res.status}`);
          throw new Error(`Django error ${res.status}: ${text}`);
        }

        let data: any = {};
        try {
          data = JSON.parse(text);
        } catch {
          setStatus("django returned non-json");
          throw new Error("Django returned non-JSON");
        }

        const secret = data?.client_secret;
        if (!secret || typeof secret !== "string") {
          setStatus("missing client_secret");
          throw new Error("Missing client_secret in Django response");
        }

        console.log("🟢 client_secret prefix:", secret.slice(0, 8));
        setStatus("client_secret ok ✅");

        return secret;
      },
    },
  });

  return (
    <main className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
      <div className="w-[420px]">
        <div className="flex items-center justify-between mb-3">
          {/* <div className="text-sm text-neutral-600">
            Status: <span className="font-medium">{status}</span>
          </div> */}
          {/* <button
            onClick={() => setOpen((v) => !v)}
            className="px-3 py-2 rounded-xl border bg-white shadow-sm text-sm hover:bg-neutral-100"
          >
            {open ? "Close" : "Open"}
          </button> */}
        </div>

        {open && (
          <div className="h-[650px] w-full rounded-2xl border bg-white shadow-lg overflow-hidden">
            <ChatKit control={control} className="h-full w-full" />
          </div>
        )}
      </div>
    </main>
  );
}
