'use client';

import React from 'react';
import { Wrench, ArrowDownToLine, GitFork, ShieldCheck } from 'lucide-react';

const CARDS_DATA = [
    {
        title: 'Access to Skilled People',
        description: 'From marketing and finance to specialized roles, find the right professionals for your business.',
        icon: <Wrench className="w-5 h-5 text-white stroke-[2.5]" />,
        bgColor: 'bg-[#1ed796]',
        gridClass: '',
    },
    {
        title: 'Streamlined Process',
        description: 'Our personalized approach ensures a seamless experience for clients and candidates alike.',
        icon: <GitFork className="w-5 h-5 text-white stroke-[2.5]" />,
        bgColor: 'bg-[#001eff]',
        gridClass: '',
    },
    {
        title: 'Cost Reduction',
        description: 'Cut hiring costs by up to 70% without compromising quality.',
        icon: <ArrowDownToLine className="w-5 h-5 text-white stroke-[2.5]" />,
        bgColor: 'bg-[#001eff]',
        gridClass: 'lg:-mt-6',
    },
    {
        title: 'Diverse, Agile Teams',
        description: 'Build dynamic teams that adapt to your evolving business needs.',
        icon: <ShieldCheck className="w-5 h-5 text-white stroke-[2.5]" />,
        bgColor: 'bg-[#1ed796]',
        gridClass: '',
    },
];

export default function WhyChooseUs() {
    return (
        <section className="w-full bg-slate-50 py-16 px-6 md:px-10 overflow-hidden">
            <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

                <div className="lg:col-span-5 flex flex-col items-start text-left pr-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#1e293b] tracking-tight mb-2 leading-tight">
                        Why Choose Us
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-base lg:text-[16px] font-medium tracking-wide mb-4">
                        Your Gateway to Exceptional People
                    </p>

                    <div className="w-14 h-1 bg-[#1ed796] rounded-full mb-6" />

                    <p className="text-[#64748b] text-[14px] sm:text-[15px] font-semibold leading-relaxed max-w-xl">
                        At Remote Teams, we connect businesses with exceptional talent while keeping the hiring process simple and cost-efficient. Whether you&apos;re looking for a single specialist or building an entire team, we&apos;ve got you covered.
                    </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-start pt-6 lg:pt-0">

                    <div className="flex flex-col gap-5">
                        <WhyCard item={CARDS_DATA[0]} />
                        <WhyCard item={CARDS_DATA[1]} />
                    </div>

                    <div className="flex flex-col gap-5">
                        <WhyCard item={CARDS_DATA[2]} />
                        <WhyCard item={CARDS_DATA[3]} />
                    </div>

                </div>

            </div>
        </section>
    );
}

function WhyCard({ item }: { item: typeof CARDS_DATA[0] }) {
    return (
        <div
            className={`w-full ${item.bgColor} ${item.gridClass} rounded-xl p-5 sm:p-6 text-white shadow-[0_6px_20px_rgba(0,0,0,0.02)] transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-[0_15px_35px_rgba(0,0,0,0.1)] flex flex-col items-start min-h-[200px] justify-start`}
        >
            <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center mb-4 backdrop-blur-sm">
                {item.icon}
            </div>

            <h3 className="text-lg sm:text-xl font-black tracking-tight mb-2 leading-snug">
                {item.title}
            </h3>

            <p className="text-white/90 text-[13.5px] sm:text-[14px] font-semibold leading-relaxed">
                {item.description}
            </p>
        </div>
    );
}