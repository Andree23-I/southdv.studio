"use client";

import { useEffect } from "react";

export default function EnglishDocumentLanguage() {
  useEffect(() => {
    document.documentElement.lang = "en";
    return () => { document.documentElement.lang = "it"; };
  }, []);
  return null;
}
