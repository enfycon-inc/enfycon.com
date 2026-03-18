"use client";

import Script from "next/script";

const TurnstileWidget = ({ siteKey, theme = "light" }) => {
    if (!siteKey) return null;

    return (
        <>
            <Script
                id="cf-turnstile-api"
                src="https://challenges.cloudflare.com/turnstile/v0/api.js"
                strategy="afterInteractive"
            />
            <div
                className="cf-turnstile"
                data-sitekey={siteKey}
                data-theme={theme}
            ></div>
        </>
    );
};

export default TurnstileWidget;
