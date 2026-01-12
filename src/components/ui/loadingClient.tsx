// ClientComponent.tsx
"use client";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import SplashScreen from "./splashScreen";

export default function LoadingClient({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Only show splash screen on home page after mount
        if (pathname === "/") {
            setIsLoading(true);
        }
    }, [pathname]);

    // Prevent hydration mismatch by only showing splash screen after mount
    if (!mounted) {
        return <>{children}</>;
    }

    return (
        <>
            {isLoading ? (
                <SplashScreen finishLoading={() => setIsLoading(false)} />
            ) : (
                <>{children}</>
            )}
        </>
    );
}
