"use client";

import dynamic from "next/dynamic";

/** The catalogue popup shows 30 seconds after load, so its code is fetched on demand. */
const DownloadPopup = dynamic(() => import("@/components/DownloadPopup"), { ssr: false });

export default DownloadPopup;
