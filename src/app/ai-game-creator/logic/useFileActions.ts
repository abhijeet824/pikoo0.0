"use client";

import { useState } from "react";
import JSZip from "jszip";
import { getPikooFile } from "../action/download";


interface FileActionsProps {
  deployedUrl: string | null;
}

export const useFileActions = ({ deployedUrl }: FileActionsProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const extractUuid = (url: string): string | null => {
    try {
      const parsedUrl = new URL(url);
      const pathParts = parsedUrl.pathname.split('/').filter(p => p.length > 0);
      return pathParts[0] || null;
    } catch {
      return null;
    }
  };

  // Shared helper to trigger browser downloads for single files or blobs
  const triggerDownload = (content: string | Blob, fileName: string, type: string) => {
    const blob = content instanceof Blob ? content : new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // 1. Download ONLY index.html
  const handleHtmlClick = async () => {
    if (!deployedUrl) return;
    const uuid = extractUuid(deployedUrl);
    if (!uuid) return;

    try {
      setIsDownloading(true);
      const htmlContent = await getPikooFile(uuid, "index.html");
      triggerDownload(htmlContent, "index.html", "text/html");
    } catch (error) {
      console.error("HTML download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  // 2. Download ONLY config.json
  const handleConfigClick = () => {
    if (!deployedUrl) return;
    const uuid = extractUuid(deployedUrl);
    
    const content = JSON.stringify({ 
      url: deployedUrl, 
      exportedAt: new Date().toISOString(),
      generator: "Pikoo Studio",
      uuid: uuid
    }, null, 2);
    
    triggerDownload(content, "config.json", "application/json");
  };

  // 3. Download Everything as a ZIP
  const handleDownloadAll = async () => {
    if (!deployedUrl) return;
    const uuid = extractUuid(deployedUrl);
    if (!uuid) return;

    setIsDownloading(true);
    const zip = new JSZip();

    try {
      // Fetch HTML via Server Action
      const htmlContent = await getPikooFile(uuid, "index.html");
      zip.file("index.html", htmlContent);

      // Create Config JSON
      const configContent = JSON.stringify({ 
        url: deployedUrl, 
        exportedAt: new Date().toISOString(),
        uuid: uuid 
      }, null, 2);
      zip.file("config.json", configContent);

      // Generate and Download ZIP
      const zipBlob = await zip.generateAsync({ type: "blob" });
      triggerDownload(zipBlob, `pikoo-project-${uuid}.zip`, "application/zip");

    } catch (error) {
      console.error("Bundle download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };



  return {
    handleHtmlClick,   // Individual HTML download
    handleConfigClick, // Individual JSON download
    handleDownloadAll, // Combined ZIP download
    isDownloading,
  };
};