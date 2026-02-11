"use client";

import { useState } from "react";
import JSZip from "jszip";
import axiosInstance from "@/lib/axiosInstance"; // ✅ use YOUR interceptor

interface FileActionsProps {
  deployedUrl: string | null;
}

export const useFileActions = ({ deployedUrl }: FileActionsProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const extractUuid = (url: string): string | null => {
    try {
      const parsedUrl = new URL(url);
      const pathParts = parsedUrl.pathname.split("/").filter((p) => p.length > 0);
      return pathParts[1] || null;
    } catch {
      return null;
    }
  };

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

  /**
   * ✅ Replace this URL with your REAL backend endpoint.
   * Example formats:
   * 1) /api/pikoo/file/{uuid}/{filename}
   * 2) /api/pikoo/file/{uuid}?name=index.html
   *
   * Below I'm using format #1.
   */
  const fetchPikooFile = async (uuid: string, fileName: "index.html" | "config.json") => {
    const res = await axiosInstance.get<string>(`/api/pikoo/file/${uuid}/${fileName}`, {
      responseType: "text" as any, // ensures raw text
    });
    return res.data;
  };

  const handleHtmlClick = async () => {
    if (!deployedUrl) return;
    const uuid = extractUuid(deployedUrl);
    if (!uuid) return;

    try {
      setIsDownloading(true);
      const htmlContent = await fetchPikooFile(uuid, "index.html");
      triggerDownload(htmlContent, "index.html", "text/html");
    } catch (error) {
      console.error("HTML download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleConfigClick = async () => {
    if (!deployedUrl) return;
    const uuid = extractUuid(deployedUrl);
    if (!uuid) return;

    try {
      setIsDownloading(true);
      const configContent = await fetchPikooFile(uuid, "config.json");
      triggerDownload(configContent, "config.json", "application/json");
    } catch (error) {
      console.error("Config download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDownloadAll = async () => {
    if (!deployedUrl) return;
    const uuid = extractUuid(deployedUrl);
    if (!uuid) return;

    setIsDownloading(true);
    const zip = new JSZip();

    try {
      const [htmlContent, configContent] = await Promise.all([
        fetchPikooFile(uuid, "index.html"),
        fetchPikooFile(uuid, "config.json"),
      ]);

      zip.file("index.html", htmlContent);
      zip.file("config.json", configContent);

      const zipBlob = await zip.generateAsync({ type: "blob" });
      triggerDownload(zipBlob, `pikoo-project-${uuid}.zip`, "application/zip");
    } catch (error) {
      console.error("Bundle download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return {
    handleHtmlClick,
    handleConfigClick,
    handleDownloadAll,
    isDownloading,
  };
};
