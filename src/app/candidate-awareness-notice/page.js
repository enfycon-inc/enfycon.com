import React from "react";
import { constructMetadata } from "@/libs/seo";
import NoticeContent from "./NoticeContent";

export const metadata = constructMetadata({
    title: "Candidate Awareness Notice | enfycon",
    description: "Important information regarding candidate safety and recruitment transparency at enfycon.",
    pathname: "/candidate-awareness-notice",
});

const CandidateAwarenessNotice = () => {
    return <NoticeContent />;
};

export default CandidateAwarenessNotice;
