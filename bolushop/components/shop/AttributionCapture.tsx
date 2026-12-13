"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

export default function AttributionCapture() {
    useEffect(() => {
        if (process.env.NEXT_PUBLIC_ATTRIBUTION_ENABLED === "true") captureAttribution();
    }, []);
    return null;
}
