"use client";

import { Share2, Download, FileCode, File } from "lucide-react";

interface FileActionsProps {
  deployedUrl: string | null;
}

export const useFileActions = ({ deployedUrl }: FileActionsProps) => {
  
  // Internal helper to trigger browser downloads
  const triggerDownload = (content: string, fileName: string, type: string) => {
    if (!deployedUrl) return;
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // 1. Download HTML Redirector
  const handleHtmlClick = async () => {
  if (!deployedUrl) return;

  try {
    const response = await fetch(`${deployedUrl}index.html`);

    if (!response.ok) {
      throw new Error("Failed to fetch HTML");
    }

    const htmlContent = await response.text();

    triggerDownload(htmlContent, "index.html", "text/html");
  } catch (error) {
    console.error("HTML download failed:", error);
  }
};


  // 2. Download JSON Manifest
  const handleConfigClick = () => {
    if (!deployedUrl) return;
    const content = JSON.stringify({ 
      url: deployedUrl, 
      exportedAt: new Date().toISOString(),
      generator: "Pikoo Studio" 
    }, null, 2);
    triggerDownload(content, "config.json", "application/json");
  };

  // 3. Share URL
  const handleShare = async () => {
    if (!deployedUrl) return;
    try {
      await navigator.clipboard.writeText(deployedUrl);
      // If you have a toast/alert system, trigger it here
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  // 4. Download All
  const handleDownloadAll = () => {
    handleHtmlClick();
    setTimeout(handleConfigClick, 250);
  };

  return {
    handleHtmlClick,
    handleConfigClick,
    handleShare,
    handleDownloadAll,
  };
};