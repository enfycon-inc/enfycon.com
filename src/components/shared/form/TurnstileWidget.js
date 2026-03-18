"use client";

import { useEffect, useRef, useState } from "react";

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

const getTurnstileScriptPromise = () => {
    if (typeof window === "undefined") return Promise.reject(new Error("Window is not available"));
    if (window.turnstile) return Promise.resolve();

    if (window.__turnstileScriptPromise) {
        return window.__turnstileScriptPromise;
    }

    window.__turnstileScriptPromise = new Promise((resolve, reject) => {
        const existingScript = document.querySelector('script[data-turnstile="true"]');

        if (existingScript) {
            existingScript.addEventListener("load", () => resolve(), { once: true });
            existingScript.addEventListener("error", () => reject(new Error("Failed to load Turnstile script")), { once: true });
            return;
        }

        const script = document.createElement("script");
        script.src = TURNSTILE_SRC;
        script.async = true;
        script.defer = true;
        script.setAttribute("data-turnstile", "true");
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Failed to load Turnstile script"));
        document.head.appendChild(script);
    });

    return window.__turnstileScriptPromise;
};

const TurnstileWidget = ({ siteKey, theme = "light" }) => {
    const [scriptReady, setScriptReady] = useState(false);
    const [errorText, setErrorText] = useState("");
    const containerRef = useRef(null);
    const widgetIdRef = useRef(null);

    useEffect(() => {
        let isMounted = true;

        if (!siteKey) return undefined;

        getTurnstileScriptPromise()
            .then(() => {
                if (isMounted) setScriptReady(true);
            })
            .catch((error) => {
                console.error("Turnstile script load failed:", error);
                if (isMounted) {
                    setErrorText("Verification failed to load. Please disable blockers and refresh.");
                }
            });

        return () => {
            isMounted = false;
        };
    }, [siteKey]);

    useEffect(() => {
        if (!siteKey || !scriptReady || !containerRef.current || typeof window === "undefined" || !window.turnstile) {
            return;
        }

        const renderWidget = () => {
            try {
                if (widgetIdRef.current !== null) {
                    window.turnstile.remove(widgetIdRef.current);
                    widgetIdRef.current = null;
                }

                const widgetId = window.turnstile.render(containerRef.current, {
                    sitekey: siteKey,
                    theme,
                    "response-field": true,
                    "response-field-name": "cf-turnstile-response",
                    callback: () => setErrorText(""),
                    "error-callback": (code) => {
                        console.error("Turnstile widget error:", code);
                        setErrorText("Verification unavailable on this domain. Check Turnstile hostname settings.");
                    },
                    "expired-callback": () => {
                        setErrorText("Verification expired. Please verify again.");
                    },
                });

                widgetIdRef.current = widgetId;
            } catch (error) {
                console.error("Turnstile render failed:", error);
                setErrorText("Verification failed to render. Please refresh and try again.");
            }
        };

        if (window.turnstile.ready) {
            window.turnstile.ready(renderWidget);
        } else {
            renderWidget();
        }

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
            <div ref={containerRef} className="cf-turnstile"></div>
            {errorText ? (
                <p className="mt-2 mb-0" style={{ color: "#fca5a5", fontSize: "13px" }}>
                    {errorText}
                </p>
            ) : null}
        </>
    );
};

export default TurnstileWidget;
