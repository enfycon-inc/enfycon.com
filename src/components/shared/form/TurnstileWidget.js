"use client";

import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import Script from "next/script";

const TurnstileWidget = forwardRef(function TurnstileWidget(
    {
        siteKey,
        theme = "light",
        size = "normal",
        action = null,
        onSuccess = null,
        onError = null,
        onExpire = null,
    },
    ref
) {
    const containerRef = useRef(null);
    const widgetIdRef = useRef(null);
    const [scriptReady, setScriptReady] = useState(false);

    // Keep callbacks in a ref so changes in parent inline functions NEVER re-render the widget
    const callbacksRef = useRef({ onSuccess, onError, onExpire });
    useEffect(() => {
        callbacksRef.current = { onSuccess, onError, onExpire };
    });

    // Fall back to environment variable if siteKey prop not explicitly provided
    const effectiveSiteKey = siteKey || process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    const renderWidget = useCallback(() => {
        if (!effectiveSiteKey || !containerRef.current || !window.turnstile) return;

        // If widget already exists and hasn't changed parameters, do NOT re-render
        if (widgetIdRef.current !== null) {
            return;
        }

        containerRef.current.innerHTML = "";

        const renderOptions = {
            sitekey: effectiveSiteKey,
            theme,
            size,
            appearance: "always",
            retry: "never",
            tabindex: -1,
            "response-field": true,
            "response-field-name": "cf-turnstile-response",
            callback: (token) => {
                callbacksRef.current.onSuccess?.(token);
            },
            "error-callback": (error) => {
                console.warn("[Cloudflare Turnstile] Caught error:", error);
                callbacksRef.current.onError?.(error);
                return true;
            },
            "expired-callback": () => {
                callbacksRef.current.onExpire?.();
            },
        };

        if (action) {
            renderOptions.action = action;
        }

        try {
            widgetIdRef.current = window.turnstile.render(containerRef.current, renderOptions);
        } catch (renderErr) {
            console.warn("[Cloudflare Turnstile] Render warning:", renderErr);
        }
    }, [effectiveSiteKey, theme, size, action]);

    // Expose reset imperative handle to parent component
    useImperativeHandle(ref, () => ({
        reset: () => {
            if (widgetIdRef.current !== null && window.turnstile) {
                try {
                    window.turnstile.reset(widgetIdRef.current);
                } catch {
                    // Fall back to re-render
                    widgetIdRef.current = null;
                    renderWidget();
                }
            } else {
                widgetIdRef.current = null;
                renderWidget();
            }
        },
        getResponse: () => {
            if (widgetIdRef.current !== null && window.turnstile) {
                try {
                    return window.turnstile.getResponse(widgetIdRef.current);
                } catch {
                    return null;
                }
            }
            return null;
        },
    }), [renderWidget]);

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

    if (!effectiveSiteKey) return null;

    return (
        <>
            <Script
                id="cf-turnstile-api"
                src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                strategy="afterInteractive"
                onLoad={() => setScriptReady(true)}
            />
            <div
                ref={containerRef}
                className="cf-turnstile"
                tabIndex={-1}
                style={{ outline: "none" }}
            ></div>
        </>
    );
});

export default TurnstileWidget;
