"use client";

import React from 'react';
import { Terminal, FileCode, File, Download, Loader2 } from "lucide-react";
import { useFileActions } from '../logic/useFileActions';

interface BundleExportProps {
  deployedUrl: string;
}

export const BundleExport: React.FC<BundleExportProps> = ({ deployedUrl }) => {
  const { 
    handleHtmlClick, 
    handleConfigClick, 
    handleDownloadAll, 
    isDownloading
  } = useFileActions({ deployedUrl });

  // Tightened padding and gap for a more "compact" look
  const cardStyles = `
    flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 border-black bg-white 
    shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] 
    active:translate-x-[1px] active:translate-y-[1px] active:shadow-none 
    transition-all cursor-pointer group
  `;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Terminal className="w-3 h-3 text-black" />
        <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">
          Bundle Export
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {/* index.html */}
        <div onClick={handleHtmlClick} className={cardStyles}>
          <FileCode className="w-4 h-4 text-black group-hover:text-orange-600 transition-colors" />
          <div className="flex items-center gap-1.5">
            <p className="text-[11px] font-bold text-black">index.html</p>
            <span className="w-[1px] h-2 bg-gray-200" />
            <p className="text-[9px] text-gray-400 uppercase font-medium">Launcher</p>
          </div>
        </div>

        {/* config.json */}
        <div onClick={handleConfigClick} className={cardStyles}>
          <File className="w-4 h-4 text-black group-hover:text-blue-600 transition-colors" />
          <div className="flex items-center gap-1.5">
            <p className="text-[11px] font-bold text-black">config.json</p>
            <span className="w-[1px] h-2 bg-gray-200" />
            <p className="text-[9px] text-gray-400 uppercase font-medium">Metadata</p>
          </div>
        </div>

        {/* Download All - Slimmed Down */}
        <button 
          onClick={handleDownloadAll} 
          disabled={isDownloading}
          className={`
            relative overflow-hidden flex items-center gap-2 px-4 py-1.5 rounded-lg border-2 border-black transition-all
            ${isDownloading 
              ? "bg-gray-100 cursor-wait shadow-none translate-x-[1px] translate-y-[1px]" 
              : "bg-white text-black hover:bg-black hover:text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
            }
          `}
        >
          <div className="relative z-10 flex items-center gap-2">
            {isDownloading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <p className="text-[10px] font-black uppercase italic">
              {isDownloading ? "Downloading..." : "Download All"}
            </p>
          </div>

          {isDownloading && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="w-full h-full bg-gradient-to-r from-transparent via-black/5 to-transparent animate-[scan_1.5s_infinite]" />
            </div>
          )}
        </button>
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};