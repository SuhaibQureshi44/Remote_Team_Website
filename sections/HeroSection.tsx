'use client';

import React, { useEffect, useState, useRef } from 'react';

export default function HeroSection() {
    const line1Text = "Don't Just Hire the Best Staff,";
    const line2Text = "Hire the Best People";

    const [displayLine1, setDisplayLine1] = useState("");
    const [displayLine2, setDisplayLine2] = useState("");
    const [showCursor, setShowCursor] = useState(true);
    const [isLine1Typing, setIsLine1Typing] = useState(true);

    const sectionRef = useRef<HTMLDivElement>(null);

    const line1Speed = 30;
    const line2Speed = 30;

    useEffect(() => {
        let timer1: NodeJS.Timeout;
        let timer2: NodeJS.Timeout;

        const startTypingEffect = () => {
            setDisplayLine1("");
            setDisplayLine2("");
            setIsLine1Typing(true);

            let currentIdx1 = 0;
            let currentIdx2 = 0;

            clearInterval(timer1);
            clearInterval(timer2);

            timer1 = setInterval(() => {
                if (currentIdx1 < line1Text.length) {
                    setDisplayLine1(line1Text.slice(0, currentIdx1 + 1));
                    currentIdx1++;
                } else {
                    clearInterval(timer1);
                    setIsLine1Typing(false);

                    timer2 = setInterval(() => {
                        if (currentIdx2 < line2Text.length) {
                            setDisplayLine2(line2Text.slice(0, currentIdx2 + 1));
                            currentIdx2++;
                        } else {
                            clearInterval(timer2);
                        }
                    }, line2Speed);
                }
            }, line1Speed);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    startTypingEffect();
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        const cursorTimer = setInterval(() => {
            setShowCursor((prev) => !prev);
        }, 500);

        return () => {
            clearInterval(timer1);
            clearInterval(timer2);
            clearInterval(cursorTimer);
            if (sectionRef.current) observer.disconnect();
        };
    }, [line1Speed, line2Speed]);

    return (
        <section
            ref={sectionRef}
            className="relative w-full min-h-[88.5vh] flex items-center justify-center overflow-hidden"
        >
            <video
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
                playsInline
                autoPlay
                loop
                muted
            >
                <source src="/home-mrt.mp4" type="video/mp4" />
            </video>

            <div
                className="absolute inset-0 z-10 mix-blend-multiply"
                style={{ backgroundColor: 'rgba(0, 11, 212, 0.55)' }}
            />

            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/70 via-blue-900/40 to-transparent z-15" />

            <div className="w-full px-6 md:px-10 flex items-center relative z-20">

                <div className="w-full lg:w-1/2 flex flex-col items-start text-left text-white pt-8 pb-10">

                    <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight leading-[1.25] mb-4 drop-shadow-sm select-none">

                        <span className="inline-flex items-center w-max max-w-full whitespace-nowrap mb-1">
                            <span>{displayLine1}</span>
                            {isLine1Typing && (
                                <span
                                    className={`inline-block text-cyan-400 font-normal w-[3px] bg-cyan-400 h-[30px] sm:h-[38px] lg:h-[42px] ml-1.5 self-center transition-opacity duration-100 ${showCursor ? 'opacity-100' : 'opacity-0'
                                        }`}
                                >
                                </span>
                            )}
                        </span>

                        <span className="inline-flex items-center w-max max-w-full whitespace-nowrap block">
                            <span>{displayLine2}</span>
                            {!isLine1Typing && (
                                <span
                                    className={`inline-block text-cyan-400 font-normal w-[3px] bg-cyan-400 h-[30px] sm:h-[38px] lg:h-[42px] ml-1.5 self-center transition-opacity duration-100 ${showCursor ? 'opacity-100' : 'opacity-0'
                                        }`}
                                >
                                </span>
                            )}
                        </span>
                    </h1>

                    <p className="text-sm sm:text-base lg:text-[16px] text-white/90 font-medium leading-relaxed mb-7 max-w-xl drop-shadow-sm">
                        Simplify hiring with access to skilled professionals tailored to your needs.
                        Boost productivity, cut costs, and build great teams effortlessly.
                    </p>

                    <button
                        suppressHydrationWarning={true}
                        className="border-2 border-white text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-lg tracking-wider uppercase bg-transparent transition-all duration-300 hover:bg-white hover:text-[#001eff] active:scale-95 shadow-sm cursor-pointer"
                    >
                        Schedule a free consultation
                    </button>
                </div>

            </div>
        </section>
    );
}