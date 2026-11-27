"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MailIcon, PhoneIcon } from "./Icons";
import { SITE, mailtoLink } from "@/lib/site";

/**
 * Sticky bottom bar for phones & small tablets (hidden from md up and on /contact).
 * Email is the main action. When SITE.phone is filled in later, a "Call" button appears automatically.
 */
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <div className="bottom-safe fixed inset-x-0 bottom-0 z-40 border-t border-mist-200 bg-white/95 px-3 pt-2.5 shadow-[0_-12px_30px_-12px_rgba(11,59,115,0.25)] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md gap-2.5">
        <a
          href={mailtoLink()}
          aria-label={`Email ${SITE.email}`}
          className="btn-ghost flex-1 !gap-2 !px-3 !py-3"
        >
          <MailIcon width={17} height={17} className="text-primary" /> Email Us
        </a>
        {/* FUTURE PHONE: SITE.phone bharte hi "Call" button yaha apne aap dikhega */}
        {SITE.hasPhone && (
          <a href={`tel:${SITE.phoneTel}`} aria-label="Call us" className="btn-ghost !gap-2 !px-4 !py-3">
            <PhoneIcon width={17} height={17} className="text-primary" />
          </a>
        )}
        <Link href="/contact" className="btn-gradient flex-[1.3] !px-3 !py-3">
          Book Site Visit
        </Link>
      </div>
    </div>
  );
}
