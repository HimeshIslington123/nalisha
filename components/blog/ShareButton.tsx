
"use client";

import { useState } from "react";
import {
  Copy,
  Check,
  Share2,
  MessageCircle,
} from "lucide-react";

type Props = {
  title: string;
  description: string;
};

export default function ShareButton({
  title,
  description,
}: Props) {
  const [copied, setCopied] = useState(false);

  // Get URL only when running in the browser
  const getUrl = () => {
    if (typeof window === "undefined") return "";
    return window.location.href;
  };

  // Copy article link
  const copyLink = async () => {
    const url = getUrl();
    if (!url) return;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.prompt("Copy this article link:", url);
    }
  };

  // Native sharing
  const shareNative = async () => {
    const url = getUrl();
    if (!url) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url,
        });
      } catch {
        // User cancelled sharing
      }
    } else {
      await copyLink();
    }
  };

  // WhatsApp sharing
  const whatsappUrl =
    typeof window !== "undefined"
      ? `https://wa.me/?text=${encodeURIComponent(
          `${title} ${window.location.href}`
        )}`
      : "#";

  return (
    <div className="blog-share">
      <span className="blog-share-label">Share article</span>

      <button
        onClick={shareNative}
        aria-label="Share article"
        title="Share article"
        className="blog-share-button"
      >
        <Share2 size={17} />
      </button>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on WhatsApp"
        className="blog-share-button"
      >
        <MessageCircle size={17} />
      </a>

      <button
        onClick={copyLink}
        aria-label="Copy article link"
        title="Copy link"
        className="blog-share-button"
      >
        {copied ? <Check size={17} /> : <Copy size={17} />}
      </button>

      {copied && (
        <span className="blog-copied">
          Link copied!
        </span>
      )}
    </div>
  );
}
