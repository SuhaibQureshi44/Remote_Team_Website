'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

const STATS_DATA = [
    { name: 'Administration and Accounting', targetWidth: '92%' },
    { name: 'Executive Assistants', targetWidth: '85%' },
    { name: 'Customer Support', targetWidth: '78%' },
    { name: 'Marketing and Design', targetWidth: '72%' },
    { name: 'Operations', targetWidth: '63%' },
    { name: 'Paralegals', targetWidth: '48%' },
    { name: 'Sales', targetWidth: '38%' },
    { name: 'Tech & IT', targetWidth: '32%' },
];

export default function IndustryTrust() {
    const [isVisible, setIsVisible] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                } else {
                    setIsVisible(false);
                }
            },
            {
                threshold: 0.3,
            }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => {
            if (containerRef.current) {
                observer.unobserve(containerRef.current);
            }
        };
    }, []);

    return (
        <section ref={containerRef} className="w-full bg-white py-16 px-6 md:px-10 overflow-hidden">
            <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

                <div className="lg:col-span-7 flex flex-col items-start text-left w-full">
                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#1e293b] tracking-tight mb-2 leading-tight">
                        Trusted by Businesses <br /> Across Industries
                    </h2>

                    <div className="w-14 h-1 bg-[#1ed796] rounded-full mb-8" />

                    <div className="w-full space-y-3.5">
                        {STATS_DATA.map((item, index) => (
                            <div key={index} className="w-full flex flex-col gap-1.5">
                                <span className="text-[#1e293b] text-sm sm:text-[15px] font-bold tracking-wide">
                                    {item.name}
                                </span>

                                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden relative">
                                    <div
                                        style={{
                                            width: isVisible ? item.targetWidth : '0%',
                                            transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
                                        }}
                                        className="h-full bg-[#001eff] rounded-full shadow-[0_1px_3px_rgba(0,30,255,0.15)]"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        suppressHydrationWarning={true}
                        className="mt-8 bg-[#1ed796] hover:bg-[#001eff] text-white font-black px-6 py-3 rounded-lg text-sm tracking-wide transition-all duration-300 ease-in-out active:scale-95 shadow-md hover:shadow-[0_4px_15px_rgba(0,30,255,0.2)] cursor-pointer"
                    >
                        Start Now
                    </button>
                </div>

                <div className="lg:col-span-5 flex items-center justify-center w-full pt-6 lg:pt-0">
                    <div className="w-full max-w-[420px] aspect-[19/20] relative selection:bg-transparent">
                        <Image
                            src="/Group-19-8-1.png"
                            alt="Industry showcase illustration"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}