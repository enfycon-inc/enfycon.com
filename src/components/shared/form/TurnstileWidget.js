"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";

const TurnstileWidget = ({ siteKey, theme = "light", size = "normal" }) => {
    const containerRef = useRef(null);
    const widgetIdRef = useRef(null);
    const [scriptReady, setScriptReady] = useState(false);

    const renderWidget = useCallback(() => {
        if (!siteKey || !containerRef.current || !window.turnstile) return;

        if (widgetIdRef.current !== null) {
            try {
                window.turnstile.remove(widgetIdRef.current);
            } catch {
                // Ignore stale widget cleanup errors.
            }
            widgetIdRef.current = null;
        }

        containerRef.current.innerHTML = "";

        widgetIdRef.current = window.turnstile.render(containerRef.current, {
            sitekey: siteKey,
            theme,
            size,
            appearance: "always",
            retry: "never",
            "response-field": true,
            "response-field-name": "cf-turnstile-response",
            "error-callback": (error) => {
                console.warn("[Cloudflare Turnstile] Caught error:", error);
                return true; // Return true to indicate the error is handled and prevent bubbling as uncaught exception
            }
        });
    }, [siteKey, theme, size]);

    useEffect(() => {
        if (window.turnstile) {
            setScriptReady(true);
        }
    }, []);

    useEffect(() => {
        if (!scriptReady) return;
        renderWidget();

        return () => {
            if (!window.turnstile || widgetIdRef.current === null) return;
            try {
                window.turnstile.remove(widgetIdRef.current);
            } catch {
                // Ignore stale widget cleanup errors.
            }
            widgetIdRef.current = null;
        };
    }, [scriptReady, renderWidget]);

    if (!siteKey) return null;

    return (
        <>
            <Script
                id="cf-turnstile-api"
                src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                strategy="afterInteractive"
                onLoad={() => setScriptReady(true)}
            />
            <div ref={containerRef} className="cf-turnstile"></div>
        </>
    );
};

export default TurnstileWidget;
