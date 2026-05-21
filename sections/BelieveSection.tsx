'use client';

import React from 'react';
import Image from 'next/image';

const FEATURES_DATA = [
    {
        title: 'Soft Skills Over Hard Stats',
        desc: 'We prioritize the human element in hiring, ensuring every placement is a cultural and professional fit.',
    },
    {
        title: 'Remote Work Beyond IT',
        desc: 'From marketing and administration to customer support and design, we prove that every role can thrive remotely.',
    },
    {
        title: 'From One Hire to Entire Teams',
        desc: 'Whether you need a single specialist or a fully operational team, we’ve successfully placed candidates in roles ranging from individual contributors to large-scale teams.',
    },
    {
        title: 'Commitment to Longevity',
        desc: 'Many of our placements stay with their companies for years, growing alongside the businesses they help thrive.',
    },
    {
        title: 'Personalized Solutions',
        desc: 'We tailor every search to your unique needs, focusing on creating opportunities for growth for both our clients and our candidates.',
    },
];

export default function BelieveSection() {
    return (
        <section className="w-full bg-[#f8fafc] py-16 px-6 md:px-10 overflow-hidden">
            <div className="w-full max-w-[1440px] mx-auto">

                <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#1e293b] tracking-tight leading-tight">
                        We Believe in People,<br className="sm:hidden" /> Not Just Numbers
                    </h2>
                    <p className="text-[#64748b] text-sm sm:text-base lg:text-[16px] font-medium max-w-2xl mx-auto leading-relaxed">
                        At Remote Teams, we’re redefining what it means to build teams by focusing on people, their growth, and their fit within your company culture.
                    </p>
                    <div className="w-14 h-1 bg-[#1ed796] rounded-full mx-auto mt-3" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-8">

                    <div className="lg:col-span-5 flex items-center justify-center w-full">
                        <div className="w-full max-w-[380px] aspect-[19/20] relative selection:bg-transparent">
                            <Image
                                src="/Group-18-4.png"
                                alt="People and culture team workspace layout"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-center space-y-5 w-full">

                        <p className="text-[#64748b] text-[14px] sm:text-[15px] leading-relaxed font-semibold">
                            We’re more than just a staffing solution — we’re your strategic partner in connecting businesses with the right talent. Our approach isn’t just about filling positions; it’s about creating meaningful matches between exceptional professionals and forward-thinking companies.
                        </p>

                        <div className="space-y-4">
                            {FEATURES_DATA.map((feat, idx) => (
                                <div key={idx} className="flex items-start gap-3 group">

                                    <div className="flex-shrink-0 mt-1">
                                        <svg
                                            className="w-4 h-4 text-[#001eff] stroke-[3.5]"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>

                                    <div className="space-y-0.5">
                                        <h3 className="text-base sm:text-[17px] font-black text-[#1e293b] tracking-wide">
                                            {feat.title}
                                        </h3>
                                        <p className="text-[#64748b] text-[13.5px] sm:text-[14px] leading-relaxed font-medium">
                                            {feat.desc}
                                        </p>
                                    </div>

                                </div>
                            ))}
                        </div>

                        <p className="text-[#64748b] text-[13.5px] sm:text-[14px] leading-relaxed font-medium border-t border-slate-200/60 pt-5">
                            Our clients span industries, including real estate, law, e-commerce, insurance, and tech, and our experience allows us to tackle challenges across diverse markets with ease.
                        </p>

                    </div>

                </div>

            </div>
        </section>
    );
}