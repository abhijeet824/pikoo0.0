// app/.../templates/DeployedPreviewCard.tsx
"use client";

import { trackEvent } from "@/lib/mixpanel";
import { Share2, ExternalLink, Check, Download } from "lucide-react";

type Props = {
  deployedUrl: string | null;
  isLoading: boolean;
  copiedCode: string | null;
  setCopiedCode: (v: string | null) => void;
};

export default function DeployedPreviewCard({
  deployedUrl,
  isLoading,
  copiedCode,
  setCopiedCode,
}: Props) {
  if (!deployedUrl || isLoading) return null;

 const copy = () => {
  trackEvent("Experience Shared", {
    pikoo_id: deployedUrl,
    which:"game"
  });
  navigator.clipboard.writeText(deployedUrl);
  setCopiedCode(deployedUrl);
  setTimeout(() => setCopiedCode(null), 2000);
};

  return (
    <div className="mt-12 space-y-4 animate-in fade-in duration-500">
      <div className="border border-zinc-200 rounded-xl overflow-hidden bg-white shadow-sm">
       
        <div className="w-full bg-[#F5F5F5] px-2 sm:px-3 py-2 rounded-t-[8px]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            {/* URL */}
            <div className="text-[#737373] text-base font-normal leading-6 truncate">
              {deployedUrl}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2 flex-wrap sm:flex-nowrap">
             

              {/* Share */}
              <button
                type="button"
                onClick={copy}
                className="h-[42px] px-3 py-2 bg-white rounded-[10px]
                           outline outline-[0.5px] outline-black outline-offset-[-0.5px]
                           flex items-center justify-center gap-2
                           text-black text-base font-medium leading-6
                           hover:bg-zinc-50 transition cursor-pointer"
              >
                {copiedCode === deployedUrl ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Share2 className="w-5 h-5" />
                )}
                <span className="hidden xs:inline">
                  {copiedCode === deployedUrl ? "Copied" : "Share"}
                </span>
                <span className="xs:hidden">
                  {copiedCode === deployedUrl ? "Copied" : "Share"}
                </span>
              </button>

              {/* Full screen */}
              <a
                href={deployedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[42px] px-3 py-2 bg-black rounded-[10px]
                           flex items-center justify-center gap-2
                           text-white text-base font-medium leading-5
                           hover:bg-zinc-800 transition"
                  onClick={() => {
                                  trackEvent("FullScreen Button Clicked", {
                                    pikoo_id: deployedUrl,
                                  });
                                }}
              >
                <ExternalLink className="w-5 h-5" />
                <span className="hidden sm:inline">Full Screen</span>
                <span className="sm:hidden">Open</span>
              </a>
            </div>
          </div>
        </div>

        {/* Iframe */}
        <div className="bg-white">
          <iframe
            title="Game Preview"
            src={deployedUrl}
            className="w-full h-[600px] border-none"
          />
        </div>
      </div>

      {/* Mobile fallback */}
      <div className="md:hidden">
        <a
          href={deployedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full block py-3 bg-black text-white rounded-lg text-center font-bold text-sm"
        >
          Launch Game
        </a>
      </div>
    </div>
  );
}
