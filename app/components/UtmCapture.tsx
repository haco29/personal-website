"use client";

import { useEffect } from "react";

import { captureUtm } from "../../lib/utm";

// Rendered once in the root layout, so it runs on the page a visitor lands on.
export function UtmCapture() {
  useEffect(() => {
    captureUtm(window.location.search);
  }, []);

  return null;
}
