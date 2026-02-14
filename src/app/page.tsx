"use client";

import HomeHeader from "@/components/AgentComponents/Header";
import Hero from "./new-landing/templates/hero";
import ToolsSection from "./new-landing/templates/tools";
import FAQs from "./new-landing/templates/faqs";
import NewFooter from "@/components/AgentComponents/NewFooter";



export default function HomePage() {
    return (
        <>
            <HomeHeader />

            <Hero />

            <ToolsSection />

            <FAQs />

            <NewFooter />
        </>
    );
}
