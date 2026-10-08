import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import ManageCookiesButton from "@/components/shared/ManageCookiesButton";
import { footerData } from "@/data/footerData";

export const metadata = constructMetadata({
    title: "Cookie Policy & Tracking Preferences | enfycon",
    description: "Read enfycon's Cookie Policy to understand how cookies and browser storage technologies are utilized to optimize and personalize your digital experience.",
    pathname: "/cookie-policy",
});

export default function CookiePolicy() {
    return (
        <div>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <FullScreenHero
                            title={"Cookie Policy"}
                            text={"Learn how we use cookies to improve your user experience and secure our services."}
                            breadcrums={[{ name: "Cookie Policy", path: "/cookie-policy" }]}
                            image={"/images/bg/cookie-banner.jpg"}
                        />

                        <section className="privacy-content section-gap">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-12">
                                        <div className="privacy-text-wrapper">
                                            <p className="mb-4">
                                                This Cookie Policy (“Cookie Policy”) explains how enfycon (“enfycon”, “Company”, “we”, “us”, or “our”) uses cookies and similar technologies to recognize you when you visit our website at <a href="https://www.enfycon.com">www.enfycon.com</a> (“Website”). It explains what these technologies are and why we use them, as well as your rights to control our use of them.
                                            </p>

                                            <div className="my-5 p-4 rounded bg-light border">
                                                <h4 className="mb-3 text-primary">Manage Your Preferences</h4>
                                                <p className="mb-4">
                                                    You can change or withdraw your consent to cookies on our website at any time. Clicking the button below will open the cookie settings modal where you can customize your choices.
                                                </p>
                                                <ManageCookiesButton />
                                            </div>

                                            <h3 className="mt-5 mb-3">1. What are Cookies?</h3>
                                            <p className="mb-3">
                                                Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
                                            </p>
                                            <p className="mb-3">
                                                Cookies set by the website owner (in this case, enfycon) are called "first-party cookies." Cookies set by parties other than the website owner are called "third-party cookies." Third-party cookies enable third-party features or functionality to be provided on or through the website (e.g., advertising, interactive content, and analytics). The parties that set these third-party cookies can recognize your computer both when it visits the website in question and also when it visits certain other websites.
                                            </p>

                                            <h3 className="mt-5 mb-3">2. Why Do We Use Cookies?</h3>
                                            <p className="mb-3">
                                                We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our Website to operate, and we refer to these as "necessary" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Services. Third parties serve cookies through our Website for analytics, advertising, and other purposes.
                                            </p>

                                            <h3 className="mt-5 mb-3">3. Types of Cookies We Use</h3>
                                            <p className="mb-3">
                                                The specific types of first-party and third-party cookies served through our Website and the purposes they perform are described below:
                                            </p>

                                            <h5 className="mt-4 mb-2 text-dark">A. Necessary Cookies</h5>
                                            <p className="mb-3">
                                                These cookies are strictly necessary to provide you with services available through our Website and to use some of its features, such as access to secure areas. Because these cookies are strictly necessary to deliver the Website, you cannot refuse them without impacting how our Website functions. You can block or delete them by changing your browser settings, as described below.
                                            </p>

                                            <h5 className="mt-4 mb-2 text-dark">B. Functional Cookies</h5>
                                            <p className="mb-3">
                                                These cookies are used to enhance the performance and functionality of our Website but are non-essential to their use. However, without these cookies, certain functionality (like our chatbot) may become unavailable.
                                            </p>

                                            <h5 className="mt-4 mb-2 text-dark">C. Analytics and Performance Cookies</h5>
                                            <p className="mb-3">
                                                These cookies collect information that is used either in aggregate form to help us understand how our Website is being used or how effective our marketing campaigns are, or to help us customize our Website for you.
                                            </p>

                                            <h5 className="mt-4 mb-2 text-dark">D. Advertisement Cookies</h5>
                                            <p className="mb-3">
                                                These cookies are used to make advertising messages more relevant to you. They perform functions like preventing the same ad from continuously reappearing, ensuring that ads are properly displayed for advertisers, and in some cases selecting advertisements that are based on your interests.
                                            </p>

                                            <h3 className="mt-5 mb-3">4. Third-Party Integrations and Services</h3>
                                            <p className="mb-3">
                                                We integrate with trusted third-party providers (such as Google Analytics, Vercel, and Supabase) to deliver smooth functionality, analytics, and security. While we strive to work only with reputable partners who prioritize user privacy, these third parties place and read their own cookies and tracking scripts according to their own privacy policies. We encourage you to review their policies, as we do not directly control their independent processing practices.
                                            </p>

                                            <h3 className="mt-5 mb-3">5. Cookie Declaration (What is Set on Your Browser)</h3>
                                            <p className="mb-4">
                                                Below is a detailed list of the cookies and local storage items utilized on enfycon.com:
                                            </p>

                                            <div className="table-responsive mb-5">
                                                <table className="table table-bordered table-striped">
                                                    <thead className="table-dark">
                                                        <tr>
                                                            <th style={{ width: '20%' }}>Cookie / Key Name</th>
                                                            <th style={{ width: '15%' }}>Provider</th>
                                                            <th style={{ width: '15%' }}>Type</th>
                                                            <th style={{ width: '15%' }}>Expiry</th>
                                                            <th style={{ width: '35%' }}>Purpose</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            <td><code>cookie_consent</code></td>
                                                            <td>enfycon.com</td>
                                                            <td>Necessary</td>
                                                            <td>30 Days</td>
                                                            <td>Stores the user's cookie consent preference status (e.g., accepted, custom).</td>
                                                        </tr>
                                                        <tr>
                                                            <td><code>cookie_preferences</code></td>
                                                            <td>enfycon.com</td>
                                                            <td>Necessary</td>
                                                            <td>30 Days</td>
                                                            <td>Stores the JSON object of user's granular cookie choices (e.g., analytics: true/false).</td>
                                                        </tr>
                                                        <tr>
                                                            <td><code>cookie_consent_timestamp</code></td>
                                                            <td>enfycon.com</td>
                                                            <td>Necessary</td>
                                                            <td>30 Days</td>
                                                            <td>Records the timestamp of when consent was provided to calculate expiry.</td>
                                                        </tr>
                                                        <tr>
                                                            <td><code>enfycon_chat_session</code></td>
                                                            <td>enfycon.com</td>
                                                            <td>Functional</td>
                                                            <td>Session</td>
                                                            <td>Used by the AI chat helper to persist chat logs and conversation state during your visit.</td>
                                                        </tr>
                                                        <tr>
                                                            <td><code>enfycon_device_id</code></td>
                                                            <td>enfycon.com</td>
                                                            <td>Functional</td>
                                                            <td>1 Year</td>
                                                            <td>Remembers the visitor's device ID to retrieve existing chat sessions securely.</td>
                                                        </tr>
                                                        <tr>
                                                            <td><code>_ga</code></td>
                                                            <td>Google Analytics</td>
                                                            <td>Analytics</td>
                                                            <td>2 Years</td>
                                                            <td>Used to distinguish unique users and count website traffic anonymously.</td>
                                                        </tr>
                                                        <tr>
                                                            <td><code>_ga_PQDYP5GKH0</code></td>
                                                            <td>Google Analytics</td>
                                                            <td>Analytics</td>
                                                            <td>2 Years</td>
                                                            <td>Used to persist session state and cache traffic information.</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>

                                            <h3 className="mt-5 mb-3">6. How Can I Control Cookies?</h3>
                                            <p className="mb-3">
                                                You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in the Cookie Consent Banner or by clicking the <strong>"Manage Cookie Preferences"</strong> button at the top of this policy.
                                            </p>
                                            <p className="mb-3">
                                                In addition, most web browsers allow some control of most cookies through the browser settings. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website, though your access to some functionality and areas of our website may be restricted (for example, the chatbot might not remember your conversations on refresh).
                                            </p>

                                            <h3 className="mt-5 mb-3">7. Personal Data and Privacy Compliance (GDPR, CCPA & DPDP Act)</h3>
                                            <p className="mb-3">
                                                Under various data protection regulations (such as the GDPR in Europe, the CCPA/CPRA in California, and the Digital Personal Data Protection Act, 2023 in India), some of the technical identifiers collected by cookies (such as your IP address or unique device identifiers) may be classified as "personal data" or "personally identifiable information."
                                            </p>
                                            <p className="mb-3">
                                                We treat this information with the same level of care as other personal data you provide. Any cookie data that can be linked to your identity is processed in compliance with these regulations. You have the right to request access to, deletion of, or restriction on how we use your digital data by contacting our compliance officer.
                                            </p>

                                            <h3 className="mt-5 mb-3">8. Cross-Border Data Processing</h3>
                                            <p className="mb-3">
                                                Because enfycon uses global hosting infrastructures, databases, and analytics networks (like Vercel and Google), the anonymous or pseudonymous information collected by cookies may be transferred to and processed in countries outside of your country of residence (such as the United States or European Union countries).
                                            </p>
                                            <p className="mb-3">
                                                By continuing to use our website and consenting to our cookie settings, you acknowledge and agree to this cross-border processing, which is protected by standard data protection clauses and strict processing agreements with our sub-processors.
                                            </p>

                                            <h3 className="mt-5 mb-3">9. Revisions to this Policy</h3>
                                            <p className="mb-3">
                                                We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal, or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.
                                            </p>
                                            <p className="mb-3">
                                                <strong>This Policy is effective as of 06/29/2026</strong>
                                            </p>

                                            <h3 className="mt-5 mb-3">10. Contact Information</h3>
                                            <p className="mb-3">
                                                If you have any questions about our use of cookies or other technologies, please email us at <a href={`mailto:${footerData.contactInfo.email}`}>{footerData.contactInfo.email}</a>.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </main>
                    <Footer2 />
                </div>
            </div>

            <ClientWrapper />
        </div>
    );
}
