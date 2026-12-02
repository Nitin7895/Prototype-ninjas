import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { de } from "@/content/de";

/**
 * Single logo component (header and footer).
 * Client logo: /public/logo.png (259 × 76 px), loaded via next/image. Never recoloured.
 * On navy backgrounds it sits on a white plate. If the file is missing, a text version is shown.
 */
const LOGO_FILE = "/logo.png";
const LOGO_WIDTH = 259;
const LOGO_HEIGHT = 76;

const hasLogoFile = () => fs.existsSync(path.join(process.cwd(), "public", LOGO_FILE));

export function Logo({ onDark = false }: { onDark?: boolean }) {
  if (hasLogoFile()) {
    const img = (
      <Image
        src={LOGO_FILE}
        alt="EX-ADD – Agentur für Werbemittel GmbH"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        className="h-[52px] w-auto"
        unoptimized
        priority
      />
    );
    return onDark ? <span className="inline-block rounded-lg bg-white px-3 py-2">{img}</span> : img;
  }

  return (
    <span className="flex flex-col leading-none">
      <span
        className={`flex items-center text-[1.75rem] font-extrabold italic tracking-tight ${
          onDark ? "text-white" : "text-navy"
        }`}
      >
        EX-ADD
        <span aria-hidden className="ml-1.5 inline-block h-7 w-1.5 -skew-x-[18deg] rounded-[1px] bg-amber" />
      </span>
      <span className={`mt-1.5 text-[0.7rem] font-semibold tracking-wide ${onDark ? "text-white/80" : "text-muted"}`}>
        {de.company.tagline}
      </span>
    </span>
  );
}
