
'use client'
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"

// Sample story data - replace with your actual data
const spotlightStories = [
    {
        id: 1,
        title: "God Game",
        description: "Enter a world where players become gods, shaping destinies and battling for supremacy in an epic tale of power and redemption.",
        image: "/st1.jpg",
        category: "Comics",
    },
    {
        id: 2,
        title: "Dragon Heart",
        description: "A young warrior discovers the power of ancient dragons within, embarking on a journey to save their kingdom from darkness.",
        image: "/st2.jpg",
        category: "Novels",
    },
]

export function SpotLight() {
    return (
        <section className="relative min-h-[500px] md:min-h-[600px] w-full overflow-hidden rounded-2xl bg-[#0f1419]">
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f1419] via-[#0f1419]/80 to-transparent z-10" />

            <Carousel
                plugins={[Autoplay({ delay: 5000 })]}
                opts={{ loop: true }}
                className="relative z-20 h-full"
            >
                <CarouselContent className="h-full">
                    {spotlightStories.map((story) => (
                        <CarouselItem key={story.id} className="h-full">
                            <div className="flex flex-col lg:flex-row items-center justify-between h-full px-8 md:px-16 py-12 gap-8 min-h-[500px] md:min-h-[600px]">

                                <div className="flex-1 max-w-xl space-y-6">


                                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                                        {story.title}
                                    </h1>


                                    <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                                        {story.description}
                                    </p>

                                    <Button
                                        size="lg"
                                        className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 cursor-pointer hover:to-red-600 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg shadow-orange-500/25 transition-all hover:shadow-orange-500/40 hover:scale-105"
                                    >
                                        Read Now
                                    </Button>
                                </div>


                                <div className="flex-1 flex justify-center lg:justify-end max-w-md">
                                    <div className="relative">
                                        <div className="absolute -inset-4 bg-gradient-to-br from-purple-600/30 via-pink-500/20 to-orange-500/30 blur-3xl rounded-full" />

                                        <div className="relative group cursor-pointer w-[280px] md:w-[320px]">
                                            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl transform rotate-3 transition-transform group-hover:rotate-0 group-hover:scale-105">
                                                <div className="aspect-[3/4] relative">
                                                    <Image
                                                        src={story.image}
                                                        alt={story.title}
                                                        fill
                                                        className="object-cover"
                                                        sizes="(max-width: 768px) 280px, 320px"
                                                    />

                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                                    <div className="absolute bottom-0 left-0 right-0 p-4">
                                                        <span className="inline-block px-2 py-1 text-xs font-medium bg-orange-500/80 text-white rounded mb-2">
                                                            {story.category}
                                                        </span>
                                                        <h3 className="text-xl font-bold text-white drop-shadow-lg">
                                                            {story.title}
                                                        </h3>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Decorative sparkle/glow elements */}
                                            <div className="absolute -top-2 -right-2 w-4 h-4 bg-purple-400 rounded-full blur-sm animate-pulse" />
                                            <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-pink-400 rounded-full blur-md animate-pulse" style={{ animationDelay: '0.5s' }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                {/* Carousel controls - positioned at bottom center */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 z-30">
                    <CarouselPrevious className="relative inset-0 translate-x-0 translate-y-0 bg-white/10 border-white/20 text-white hover:bg-white/20" />
                    <CarouselNext className="relative inset-0 translate-x-0 translate-y-0 bg-white/10 border-white/20 text-white hover:bg-white/20" />
                </div>
            </Carousel>
        </section>
    )
}