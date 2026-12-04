
"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtranslateSettings?: {
      default_language: string;
      languages: string[];
      native_language_names: boolean;
      wrapper_selector: string;
    };
  }
}

export default function LanguageSwitcher() {
  useEffect(() => {
    // Configure GTranslate BEFORE loading its script
    window.gtranslateSettings = {
      default_language: "en",
      languages: ["en", "ne"],
      native_language_names: true,
      wrapper_selector: ".gtranslate_wrapper",
    };

    // Load the script only once
    const scriptId = "gtranslate-script";

    if (document.getElementById(scriptId)) {
      return;
    }

    const script = document.createElement("script");

    script.id = scriptId;
    script.src =
      "https://cdn.gtranslate.net/widgets/latest/dropdown.js";

    script.defer = true;

    document.body.appendChild(script);

  }, []);

  return (
    <div className="gtranslate_wrapper" />
  );
}
