'use client';

import React, { useState } from 'react';

const COMPANIES_FAQS = [
    {
        id: 'comp-1',
        question: 'Do you only have clients from the IT sector?',
        answer: 'No, we have experience hiring candidates from a wide range of sectors: Marketing, Administration, Accounting Customer Service, among others.',
    },
    {
        id: 'comp-2',
        question: 'Is there a minimum number of employees that I need to hire in order to work with you?',
        answer: 'No, if you need to add 1 person, we can take care of it. As you grow, we can continue to help you.',
    },
    {
        id: 'comp-3',
        question: 'Is it necessary to have an operation in the country where I am going to hire the person?',
        answer: 'No, we can hire the employees and have them work for your company, while being employed by us.',
    },
];

const CANDIDATES_FAQS = [
    {
        id: 'cand-1',
        question: 'Do I need to be fluent in English?',
        answer: 'Yes, for all the positions we are looking for it is important to be fluent in English. In any case, we do not always need bilingual profiles, depending on the role an intermediate level may be enough.',
    },
    {
        id: 'cand-2',
        question: 'Are all positions remote?',
        answer: 'Most of the positions we seek are 100% remote. On occasion it may happen that the client requires some presence, but they are isolated cases.',
    },
    {
        id: 'cand-3',
        question: 'Do I need to own a computer to apply?',
        answer: 'In most cases yes. The candidate is expected to own a computer to be able to work. But in the case of not having one, it is something that can be discussed with the client.',
    },
];

export default function FaqSection() {
    const [openId, setOpenId] = useState<string | null>(null);

    const toggleFaq = (id: string) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section className="w-full bg-white py-14 px-6 md:px-10 overflow-hidden border-t border-slate-100">
            <div className="w-full max-w-[1440px] mx-auto">

                <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#1e293b] tracking-tight leading-tight">
                        FAQ
                    </h2>
                    <div className="w-12 h-1 bg-[#1ed796] rounded-full mx-auto mt-2" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10 items-start max-w-6xl mx-auto">

                    <div className="w-full">
                        <h3 className="text-xl sm:text-[22px] font-black text-[#1e293b] tracking-tight mb-5">
                            Companies
                        </h3>

                        <div className="divide-y divide-slate-100">
                            {COMPANIES_FAQS.map((faq) => {
                                const isOpen = openId === faq.id;
                                return (
                                    <div key={faq.id} className="py-3.5 first:pt-0 last:pb-0">

                                        <button
                                            onClick={() => toggleFaq(faq.id)}
                                            className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer focus:outline-none"
                                        >
                                            <span className="text-[#1e293b] text-sm sm:text-[15px] font-bold tracking-wide group-hover:text-slate-600 transition-colors duration-200">
                                                {faq.question}
                                            </span>

                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? 'bg-[#1ed796] scale-105 shadow-[0_2px_8px_rgba(30,215,150,0.25)]' : 'bg-[#001eff]'
                                                }`}>
                                                <div className="relative w-3 h-3 flex items-center justify-center">
                                                    <div className="absolute w-full h-[2px] bg-white rounded-full" />
                                                    <div className={`absolute w-[2px] h-full bg-white rounded-full transition-all duration-300 ${isOpen ? 'rotate-90 opacity-0 scale-0' : 'rotate-0 opacity-100'
                                                        }`} />
                                                </div>
                                            </div>
                                        </button>

                                        <div className={`grid transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0 mt-0'
                                            }`}>
                                            <div className="overflow-hidden">
                                                <p className="text-[#64748b] text-[13.5px] sm:text-[14px] leading-relaxed font-medium pr-6">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="w-full">
                        <h3 className="text-xl sm:text-[22px] font-black text-[#1e293b] tracking-tight mb-5">
                            Candidates
                        </h3>

                        <div className="divide-y divide-slate-100">
                            {CANDIDATES_FAQS.map((faq) => {
                                const isOpen = openId === faq.id;
                                return (
                                    <div key={faq.id} className="py-3.5 first:pt-0 last:pb-0">

                                        <button
                                            onClick={() => toggleFaq(faq.id)}
                                            className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer focus:outline-none"
                                        >
                                            <span className="text-[#1e293b] text-sm sm:text-[15px] font-bold tracking-wide group-hover:text-slate-600 transition-colors duration-200">
                                                {faq.question}
                                            </span>

                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? 'bg-[#1ed796] scale-105 shadow-[0_2px_8px_rgba(30,215,150,0.25)]' : 'bg-[#001eff]'
                                                }`}>
                                                <div className="relative w-3 h-3 flex items-center justify-center">
                                                    <div className="absolute w-full h-[2px] bg-white rounded-full" />
                                                    <div className={`absolute w-[2px] h-full bg-white rounded-full transition-all duration-300 ${isOpen ? 'rotate-90 opacity-0 scale-0' : 'rotate-0 opacity-100'
                                                        }`} />
                                                </div>
                                            </div>
                                        </button>

                                        <div className={`grid transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0 mt-0'
                                            }`}>
                                            <div className="overflow-hidden">
                                                <p className="text-[#64748b] text-[13.5px] sm:text-[14px] leading-relaxed font-medium pr-6">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}