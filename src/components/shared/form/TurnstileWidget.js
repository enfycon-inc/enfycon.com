"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

const TurnstileWidget = ({ siteKey, theme = "light" }) => {
    const [scriptReady, setScriptReady] = useState(false);
    const containerRef = useRef(null);
    const widgetIdRef = useRef(null);

    useEffect(() => {
        if (typeof window !== "undefined" && window.turnstile) {
            setScriptReady(true);
        }
    }, []);

    useEffect(() => {
        if (!siteKey || !scriptReady || !containerRef.current || typeof window === "undefined" || !window.turnstile) {
            return;
        }

        if (widgetIdRef.current !== null) {
            window.turnstile.remove(widgetIdRef.current);
            widgetIdRef.current = null;
        }

        const widgetId = window.turnstile.render(containerRef.current, {
            sitekey: siteKey,
            theme,
            "response-field": true,
            "response-field-name": "cf-turnstile-response",
        });

        widgetIdRef.current = widgetId;

        return () => {
            if (typeof window !== "undefined" && window.turnstile && widgetIdRef.current !== null) {
                window.turnstile.remove(widgetIdRef.current);
                widgetIdRef.current = null;
            }
        };
    }, [siteKey, scriptReady, theme]);

    if (!siteKey) return null;

    return (
        <>
            <Script
                id="cf-turnstile-api"
                src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                strategy="afterInteractive"
                onReady={() => setScriptReady(true)}
                onLoad={() => setScriptReady(true)}
            />
            <div ref={containerRef} className="cf-turnstile"></div>
        </>
    );
};

export default TurnstileWidget;
