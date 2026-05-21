'use client';

import React from 'react';
import Image from 'next/image';

const CLIENT_LOGOS = [
    { id: 1, name: 'Google', img: '/Google.png' },
    { id: 2, name: 'Microsoft', img: '/Microsoft.png' },
    { id: 3, name: 'Slack', img: '/Slack.png' },
    { id: 4, name: 'Stripe', img: '/Stripe.png' },
    { id: 5, name: 'Airbnb', img: '/Airbnb.png' },
    { id: 6, name: 'Spotify', img: '/Spotify.png' },
    { id: 7, name: 'Amazon', img: '/Amazon.png' },
    { id: 8, name: 'Adobe', img: '/Adobe.png' },
];

const DOUBLE_LOGOS = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

export default function ClientsTrust() {
    return (
        <section className="w-full bg-white py-14 px-6 md:px-10 overflow-hidden border-t border-slate-100">
            <style jsx global>{`
                @keyframes logoMarquee {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                .animate-logo-marquee {
                    display: flex;
                    width: max-content;
                    animation: logoMarquee 25s linear infinite;
                }
                .logo-slider-container:hover .animate-logo-marquee {
                    animation-play-state: paused;
                }
            `}</style>

            <div className="w-full max-w-[1440px] mx-auto">
                <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-black text-[#1e293b] tracking-tight leading-tight">
                        Clients who trust us
                    </h2>
                    <div className="w-14 h-1 bg-[#1ed796] rounded-full mx-auto mt-2" />
                </div>

                <div className="w-full relative overflow-hidden logo-slider-container py-2 select-none">
                    <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                    <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                    <div className="animate-logo-marquee gap-12 md:gap-16 items-center">
                        {DOUBLE_LOGOS.map((logo, idx) => (
                            <div
                                key={idx}
                                className="w-[130px] md:w-[155px] h-[45px] relative flex items-center justify-center flex-shrink-0"
                            >
                                <Image
                                    src={logo.img}
                                    alt={logo.name}
                                    fill
                                    className="object-contain"
                                    sizes="155px"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}