'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { Media } from '@/payload-types';
import { cn } from '@/lib/utils';

type PropType = {
    slides: (Media | string)[];
};

const ProjectMediaSlider: React.FC<PropType> = ({ slides }) => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [emblaMainRef, emblaMainApi] = useEmblaCarousel();
    const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
        containScroll: 'keepSnaps',
        dragFree: true,
    });

    const onThumbClick = useCallback(
        (index: number) => {
            if (!emblaMainApi || !emblaThumbsApi) return;
            emblaMainApi.scrollTo(index);
        },
        [emblaMainApi, emblaThumbsApi]
    );

    const onSelect = useCallback(() => {
        if (!emblaMainApi || !emblaThumbsApi) return;
        setSelectedIndex(emblaMainApi.selectedScrollSnap());
        emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
    }, [emblaMainApi, emblaThumbsApi]);

    useEffect(() => {
        if (!emblaMainApi) return;
        onSelect();
        emblaMainApi.on('select', onSelect);
        emblaMainApi.on('reInit', onSelect);
    }, [emblaMainApi, onSelect]);

    const scrollPrev = useCallback(() => emblaMainApi && emblaMainApi.scrollPrev(), [emblaMainApi]);
    const scrollNext = useCallback(() => emblaMainApi && emblaMainApi.scrollNext(), [emblaMainApi]);

    if (!slides || slides.length === 0) return null;

    return (
        <div className="md:col-span-8 space-y-4">
            {/* Main Slider */}
            <div className="relative group overflow-hidden rounded-xl  aspect-video">
                <div className="h-full" ref={emblaMainRef}>
                    <div className="flex h-full touch-pan-y">
                        {slides.map((slide, index) => {
                            const media = slide as Media;
                            if (!media.url) return null;

                            return (
                                <div className="flex-[0_0_100%] min-w-0 relative h-full" key={media.id || index}>
                                    {media.mimeType?.startsWith('video/') ? (
                                        <video
                                            src={media.url}
                                            controls
                                            className="w-full h-full object-contain"
                                            autoPlay
                                            loop
                                            muted
                                        />
                                    ) : (
                                        <Image
                                            src={media.url}
                                            alt={media.alt || `Slide ${index + 1}`}
                                            fill
                                            className="object-contain" // Use contain to show full image without cropping
                                            priority={index === 0}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Navigation Arrows */}
                {slides.length > 1 && (
                    <>
                        <button
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-background/50 backdrop-blur-sm text-text-default hover:bg-background/80 transition-all opacity-0 group-hover:opacity-100"
                            onClick={scrollPrev}
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-background/50 backdrop-blur-sm text-text-default hover:bg-background/80 transition-all opacity-0 group-hover:opacity-100"
                            onClick={scrollNext}
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </>
                )}
            </div>

            {/* Thumbs Slider */}
            {slides.length > 1 && (
                <div className="overflow-hidden" ref={emblaThumbsRef}>
                    <div className="flex gap-2 touch-pan-y">
                        {slides.map((slide, index) => {
                            const media = slide as Media;
                            if (!media.url) return null;

                            return (
                                <button
                                    key={media.id || index}
                                    onClick={() => onThumbClick(index)}
                                    className={cn(
                                        "relative flex-[0_0_20%] aspect-video rounded-lg overflow-hidden border-2 transition-all",
                                        index === selectedIndex
                                            ? "border-ui-default opacity-100"
                                            : "border-transparent opacity-50 hover:opacity-100"
                                    )}
                                >
                                    {media.mimeType?.startsWith('video/') ? (
                                        media.thumbnailURL ? (
                                            <Image
                                                src={media.thumbnailURL}
                                                alt={media.alt || `Thumb ${index + 1}`}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <video
                                                src={media.url!}
                                                className="w-full h-full object-cover"
                                                muted
                                                playsInline
                                            />
                                        )
                                    ) : (
                                        <Image
                                            src={media.thumbnailURL || media.url!} // Use thumbnailURL if available
                                            alt={media.alt || `Thumb ${index + 1}`}
                                            fill
                                            className="object-cover"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectMediaSlider;
