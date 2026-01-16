"use client";

import React from 'react';
import { Terminal, FileCode, File, Download, Share2 } from "lucide-react";
import { useFileActions } from '../logic/useFileActions';


interface BundleExportProps {
  deployedUrl: string;
}

export const BundleExport: React.FC<BundleExportProps> = ({ deployedUrl }) => {
  // Pass the URL into our logic hook
  const { 
    handleHtmlClick, 
    handleConfigClick, 
    handleDownloadAll, 
    handleShare 
  } = useFileActions({ deployedUrl });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-3 h-3 text-black" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            Bundle Export
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {/* index.html */}
        <div onClick={handleHtmlClick} className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 hover:border-black/10 transition-all cursor-pointer group">
          <div className="p-2 bg-orange-50 rounded-lg"><FileCode className="w-5 h-5 text-orange-600" /></div>
          <div><p className="text-xs font-bold text-black">index.html</p><p className="text-[10px] text-gray-400 uppercase">Launcher</p></div>
        </div>

        {/* config.json */}
        <div onClick={handleConfigClick} className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 hover:border-black/10 transition-all cursor-pointer group">
          <div className="p-2 bg-blue-50 rounded-lg"><File className="w-5 h-5 text-blue-600" /></div>
          <div><p className="text-xs font-bold text-black">config.json</p><p className="text-[10px] text-gray-400 uppercase">Metadata</p></div>
        </div>

        {/* Download All */}
        <button onClick={handleDownloadAll} className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-black bg-white hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
          <Download className="w-5 h-5" />
          <div className="text-left"><p className="text-xs font-black uppercase">Download All</p></div>
        </button>

        
      </div>
    </div>
  );
};