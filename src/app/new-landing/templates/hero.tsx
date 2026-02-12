"use client";

type HeroSectionProps = {
    title?: string;
    description?: string;
    ctaText?: string;
    onCtaClick?: () => void;
};

export default function HeroSection({
    title = "Technology Experiments For Storytelling",
    description = `Experiments on the bleeding edge of technology to empower video and
  gaming content creators. Some tools include Hooks Finder, Game Design
  Document Maker and AI Game Generator from Text.`,
    ctaText = "Sign Up",
    onCtaClick,
}: HeroSectionProps) {
    return (
        <section className="w-full bg-[#DAEF68] border border-black/10">
            <div className="max-w-7xl mx-auto px-6 py-28">

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <div className="space-y-8">
                        <h1 className="text-4xl md:text-6xl font-semibold leading-tight text-black">
                            {title}
                        </h1>


<button
  onClick={onCtaClick}
  className="
    inline-flex
    h-14
    px-30
    items-center
    justify-center
    gap-3
    rounded-[12px]
    border
    border-black
    bg-black
    text-white
    text-lg
    font-semibold
    cursor-pointer
    transition-all
    duration-200
    ease-in-out
    hover:bg-white
    hover:text-black
    hover:scale-105
    hover:shadow-xl
    active:scale-95
  "
>
  {ctaText}
</button>









                    </div>

                    {/* Right Content */}
                    <div className="text-lg md:text-xl font-medium leading-relaxed text-black/90">
                        {description}
                    </div>

                </div>
            </div>
        </section>
    );
}
