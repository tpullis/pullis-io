"use client";

import { useEffect } from "react";
import { initFaro } from "@/app/lib/faro";

export default function FaroProvider() {
  useEffect(() => {
    initFaro();
  }, []);

  return null;
}
