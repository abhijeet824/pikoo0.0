"use client";

import NewHeader from "@/components/AgentComponents/NewHeader";
import FAQs from "./templates/faqs";
import ToolsSection from "./templates/tools";
import Hero from "./templates/hero";
import Footer from "@/components/Footer";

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
