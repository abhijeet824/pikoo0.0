"use client";

import HomeHeader from "@/components/SharedComponents/Header";
import Hero from "./new-landing/templates/hero";
import ToolsSection from "./new-landing/templates/tools";
import FAQs from "./new-landing/templates/faqs";
import NewFooter from "@/components/SharedComponents/Footer";
import ProfilePage from "@/components/SharedComponents/Profile";



export default function HomePage() {
    return (
        <>

            {/* <ProfilePage/> */}


            <HomeHeader />

            <Hero />

            <ToolsSection />

            <FAQs />

            <NewFooter />
        </>
    );
}
