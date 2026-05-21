'use client';

import React from 'react';
import { Check } from 'lucide-react';
import Image from 'next/image';

const CATEGORIES = [
    { title: 'Finance & Accounting:', desc: 'From bookkeeping to strategic financial planning, we\'ve got you covered.' },
    { title: 'Marketing & Sales:', desc: 'Empower your brand with talented creatives and sales representatives.' },
    { title: 'Legal:', desc: 'Navigate complex regulations with ease by leveraging skilled paralegals, compliance experts, and legal professionals.' },
    { title: 'Technology & Engineering:', desc: 'Build your digital future with the best IT and engineering talent.' }
];

const EMPLOYEES = [
    { id: 1, name: 'Yamila Gentilli', role: 'SDR Agent', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80' },
    { id: 2, name: 'Patricia Neismann', role: 'Executive Assistant', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80' },
    { id: 3, name: 'Sebastian Snekz', role: 'Customer Support', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80' },
    { id: 4, name: 'Romina', role: 'Sales Rep', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&q=80' },
    { id: 5, name: 'Alejandro M.', role: 'Full-Stack Dev', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80' },
    { id: 6, name: 'Sarah Jenkins', role: 'UI/UX Designer', img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=80' },
    { id: 7, name: 'Michael Chang', role: 'DevOps Engineer', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80' },
    { id: 8, name: 'Fatima Noor', role: 'Data Analyst', img: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=800&q=80' },
];

const DOUBLE_EMPLOYEES = [...EMPLOYEES, ...EMPLOYEES];

export default function GatewaySection() {
    return (
        <section className="w-full bg-white py-16 px-6 md:px-10 overflow-hidden">
            <style jsx global>{`
                @keyframes marquee {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                .animate-infinite-marquee {
                    display: flex;
                    width: max-content;
                    animation: marquee 40s linear infinite;
                }
                .slider-container:hover .animate-infinite-marquee {
                    animation-play-state: paused;
                }
            `}</style>

            <div className="w-full max-w-[1440px] mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#1e293b] tracking-tight leading-tight">
                        Your Gateway to Exceptional People
                    </h2>
                    <p className="text-[#64748b] text-sm sm:text-base lg:text-[16px] font-medium tracking-wide">
                        We provide access to skilled professionals across industries to help scale your business:
                    </p>
                    <div className="w-14 h-1 bg-[#1ed796] rounded-full mx-auto mt-3" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-5 max-w-5xl mx-auto mb-10 text-left">
                    {CATEGORIES.map((cat, index) => (
                        <div key={index} className="flex items-start gap-3 group">
                            <Check className="w-4.5 h-4.5 text-[#001eff] stroke-[4px] mt-1 flex-shrink-0" />
                            <p className="text-[#475569] text-[14px] sm:text-[15px] font-medium leading-relaxed">
                                <span className="font-black text-[#1e293b]">{cat.title}</span> {cat.desc}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="text-center mb-8">
                    <span className="font-black text-[#1e293b] text-xs sm:text-sm tracking-wider uppercase">And many more...</span>
                </div>

                <div className="w-full relative overflow-hidden slider-container py-3 cursor-pointer">
                    <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                    <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                    <div className="animate-infinite-marquee gap-5">
                        {DOUBLE_EMPLOYEES.map((person, idx) => (
                            <div
                                key={idx}
                                className="w-[200px] sm:w-[230px] aspect-[4/4.5] relative rounded-xl overflow-hidden bg-slate-100 shadow-[0_4px_15px_rgba(0,0,0,0.015)] transition-all duration-300 ease-out hover:scale-[1.025] hover:shadow-[0_15px_35px_rgba(0,30,255,0.1)] group/card flex-shrink-0"
                            >
                                <div className="absolute inset-0 w-full h-full bg-slate-200 z-0">
                                    <Image
                                        src={person.img}
                                        alt={person.name}
                                        fill
                                        sizes="(max-width: 768px) 200px, 230px"
                                        className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent z-10" />
                                <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5 text-left z-20 flex flex-col justify-end">
                                    <h4 className="text-white text-base sm:text-lg font-black tracking-tight leading-tight mb-0.5">
                                        {person.name}
                                    </h4>
                                    <p className="text-white/80 text-[12.5px] sm:text-[13.5px] font-semibold tracking-wide">
                                        {person.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}