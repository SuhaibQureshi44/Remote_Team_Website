'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Users, Search, Megaphone, Laptop, ArrowRight, Check } from 'lucide-react';

const SERVICES_DATA = [
    {
        id: 'staff-augmentation',
        title: 'Staff Augmentation',
        icon: <Users className="w-6 h-6 text-white" />,
        iconBg: 'bg-blue-600',
        iconCircle: 'before:bg-[#1ed796]',
        checks: [
            'RT acts as your contractor and oversees the relationship between client and employee.',
            'All legal and administrative aspects are covered.'
        ],
        bullets: [
            'The monthly fee includes salary and all related expenses.',
            'Payment into a US account.',
            'No hidden costs.'
        ]
    },
    {
        id: 'recruiting',
        title: 'Recruiting',
        icon: <Search className="w-6 h-6 text-white" />,
        iconBg: 'bg-blue-600',
        iconCircle: 'before:bg-[#1ed796]',
        checks: [
            'Our job ends once the client hires the candidate.'
        ],
        bullets: [
            'One-time fee.',
            'Payment into a US account.',
            'No hidden costs.'
        ]
    },
    {
        id: 'outsourcing',
        title: 'Outsourcing',
        icon: <Megaphone className="w-6 h-6 text-white" />,
        iconBg: 'bg-blue-600',
        iconCircle: 'before:bg-[#1ed796]',
        checks: [
            "Get results without worrying about specifics. Whether it's a project or ongoing services like graphic design, website development, software development, we deliver what you need, regardless of the individual behind the task."
        ],
        bullets: []
    },
    {
        id: 'back-office-support',
        title: 'Back Office Support',
        icon: <Laptop className="w-6 h-6 text-white" />,
        iconBg: 'bg-blue-600',
        iconCircle: 'before:bg-[#1ed796]',
        checks: [
            'Streamline your operations with our plug-and-play administrative solutions. From bookkeeping to payroll, we handle the details so you can focus on your core business.'
        ],
        bullets: []
    }
];

export default function ServicesSection() {
    return (
        <section className="w-full bg-[#f8fafc] py-16 px-6 md:px-10">
            <div className="w-full max-w-[1440px] mx-auto">

                <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#1e293b] tracking-tight">
                        The Right People, Anytime, Anywhere
                    </h2>
                    <p className="text-gray-500 text-sm sm:text-base font-medium leading-relaxed">
                        Whether you need a permanent solution or a temporary one, <br className="hidden sm:inline" />
                        we&apos;ve got a plan for you.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

                    <div className="flex flex-col gap-6">
                        <ServiceCard card={SERVICES_DATA[0]} />
                        <ServiceCard card={SERVICES_DATA[2]} />
                    </div>

                    <div className="flex flex-col gap-6">
                        <ServiceCard card={SERVICES_DATA[1]} />
                        <ServiceCard card={SERVICES_DATA[3]} />
                    </div>

                </div>

            </div>
        </section>
    );
}

function ServiceCard({ card }: { card: typeof SERVICES_DATA[0] }) {
    const router = useRouter();

    const handleCardClick = () => {
        router.push(`/services/${card.id}`);
    };

    return (
        <div
            onClick={handleCardClick}
            className="group relative w-full bg-white rounded-xl p-5 sm:p-7 border-b-4 border-[#1ed796] hover:border-[#001eff] shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(0,30,255,0.12)] transition-all duration-300 flex flex-col justify-between min-h-[290px] overflow-hidden cursor-pointer"
        >
            <div>
                <div className="relative mb-4 inline-block">
                    <div className="absolute -bottom-1 -left-1.5 w-8 h-8 rounded-full bg-[#1ed796] opacity-80 z-0" />
                    <div className="relative w-11 h-11 rounded-full bg-[#001eff] flex items-center justify-center z-10 shadow-sm">
                        {card.icon}
                    </div>
                </div>

                <h3 className="text-xl sm:text-[22px] font-black text-[#1e293b] mb-4 tracking-tight">
                    {card.title}
                </h3>

                <div className="space-y-3 mb-4">
                    {card.checks.map((text, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-[#001eff] group-hover:text-[#1ed796] stroke-[3px] mt-1 flex-shrink-0 transition-colors duration-300" />
                            <p className="text-[#475569] text-[14px] sm:text-[15px] font-medium leading-relaxed">
                                {text}
                            </p>
                        </div>
                    ))}
                </div>

                {card.bullets.length > 0 && (
                    <div className="space-y-2 mb-3 pl-1">
                        {card.bullets.map((text, idx) => (
                            <div key={idx} className="flex items-center gap-2.5">
                                <span className="w-2 h-2 rounded-full bg-[#1ed796] group-hover:bg-[#001eff] flex-shrink-0 transition-colors duration-300" />
                                <p className="text-[#475569] text-[14px] sm:text-[15px] font-medium">
                                    {text}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="w-full flex justify-end mt-2">
                <div className="w-12 h-8 rounded-l-full rounded-r-md bg-[#1ed796] group-hover:bg-[#001eff] flex items-center justify-center text-white transition-colors duration-300 shadow-sm translate-x-10 group-hover:translate-x-8 transform pr-1.5">
                    <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
                </div>
            </div>

        </div>
    );
}