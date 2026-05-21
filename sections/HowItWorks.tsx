'use client';

import React from 'react';
import Image from 'next/image';

const STEPS_DATA = [
    {
        number: '1',
        title: 'Tell Us What You Need',
        description: 'Share your requirements, and we\'ll find the best match for your team.',
    },
    {
        number: '2',
        title: 'Review and Approve',
        description: 'Evaluate our tailored shortlist of skilled professionals.',
    },
    {
        number: '3',
        title: 'Build Your Team',
        description: 'Start working with exceptional talent, reducing overhead and maximizing productivity.',
    },
];

export default function HowItWorks() {
    return (
        <section className="w-full bg-white py-16 px-6 md:px-10 overflow-hidden">
            <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

                <div className="lg:col-span-6 flex justify-center items-center relative w-full">
                    <div className="relative w-full max-w-[460px] aspect-[4/3] sm:aspect-square lg:aspect-[5/4]">
                        <Image
                            src="/Group-24.png"
                            alt="How it works graphic illustration"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

                <div className="lg:col-span-6 flex flex-col items-start justify-center">

                    <div className="mb-8 text-left">
                        <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#1e293b] tracking-tight mb-2 leading-tight">
                            How It Works
                        </h2>
                        <p className="text-gray-400 text-sm sm:text-base lg:text-[16px] font-medium tracking-wide">
                            Effortless Hiring, Limitless Potential
                        </p>
                        <div className="w-14 h-1 bg-[#1ed796] mt-3 rounded-full" />
                    </div>

                    <div className="relative w-full flex flex-col gap-6 mb-8 pl-1">

                        <div className="absolute top-4 bottom-4 left-[18px] w-[2px] bg-gray-100 z-0" />

                        {STEPS_DATA.map((step, index) => (
                            <div key={index} className="flex items-start gap-5 relative z-10 group">

                                <div className="w-9 h-9 rounded-full bg-white border border-gray-100 shadow-[0_3px_10px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#001eff] font-black text-sm flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                                    {step.number}
                                </div>

                                <div className="flex flex-col text-left pt-1">
                                    <h3 className="text-lg sm:text-[19px] font-black text-[#1e293b] tracking-tight mb-1">
                                        {step.title}
                                    </h3>
                                    <p className="text-[#64748b] text-[14px] sm:text-[15px] font-medium leading-relaxed max-w-xl">
                                        {step.description}
                                    </p>
                                </div>

                            </div>
                        ))}

                    </div>

                    <button
                        suppressHydrationWarning={true}
                        className="bg-[#1ed796] hover:bg-[#001eff] text-white font-black text-xs sm:text-sm px-6 py-3 rounded-lg tracking-wider uppercase transition-colors duration-300 shadow-[0_4px_18px_rgba(30,215,150,0.2)] hover:shadow-[0_4px_18px_rgba(0,30,255,0.25)] active:scale-95 cursor-pointer"
                    >
                        Let&apos;s Find the Right People
                    </button>

                </div>

            </div>
        </section>
    );
}