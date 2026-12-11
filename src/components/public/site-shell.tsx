"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import SiteHeader from "@/components/public/site-header";
import SiteFooter from "@/components/public/site-footer";

export default function SiteShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isPrivateArea =
        pathname.startsWith("/client") || pathname.startsWith("/admin");

    if (isPrivateArea) {
        return <>{children}</>;
    }

    return (
        <>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
        </>
    );
}