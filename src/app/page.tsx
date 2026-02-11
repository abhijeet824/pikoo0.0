"use client";

import NewHeader from "@/components/AgentComponents/NewHeader";
import Hero from "./new-landing/templates/hero";
import ToolsSection from "./new-landing/templates/tools";
import FAQs from "./new-landing/templates/faqs";



export default function HomePage() {
    return (
        <>
            <NewHeader />

            <Hero />

            <ToolsSection />

            <FAQs />

           
        </>
    );
}
