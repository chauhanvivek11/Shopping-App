'use client';
import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import Link from 'next/link';

const HeroSlider = () => {
    const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay()]);
    const slides = [
        {
            src: 'https://placehold.co/1200x500/31C48D/FFFFFF?text=New+Arrivals',
            alt: 'New Arrivals',
            title: 'Discover Our Latest Collection',
            subtitle: 'Fresh styles just for you.'
        },
        {
            src: 'https://placehold.co/1200x500/7E3AF2/FFFFFF?text=Huge+Sale',
            alt: 'Huge Sale',
            title: 'Up to 50% Off',
            subtitle: 'Don\'t miss out on our limited-time offers.'
        },
        {
            src: 'https://placehold.co/1200x500/F98080/FFFFFF?text=Free+Shipping',
            alt: 'Free Shipping',
            title: 'Free Shipping On All Orders',
            subtitle: 'Get your favorites delivered to your doorstep.'
        },
    ];

    return (
        <div className="embla rounded-lg" ref={emblaRef}>
            <div className="embla__container">
                {slides.map((slide, index) => (
                    <div className="embla__slide relative" key={index}>
                        <Image src={slide.src} alt={slide.alt} width={1200} height={500} className="w-full h-[500px] object-cover" />
                        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
                            <h2 className="text-4xl md:text-6xl font-extrabold text-white">{slide.title}</h2>
                            <p className="text-xl md:text-2xl text-white/90 mt-4">{slide.subtitle}</p>
                             <Link href="/products" className="mt-8 inline-block bg-white text-gray-800 font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-200 transition-transform transform hover:scale-105">
                                Explore
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;
