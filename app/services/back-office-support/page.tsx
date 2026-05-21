'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Zap, Plus, Minus, HelpCircle, Briefcase, Calculator, ShieldAlert, LineChart } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function BackOfficeSupportPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const coreServices = [
        {
            title: "Automated Bookkeeping",
            desc: "Keep your ledgers, balance sheets, and daily expense reports pristine. Our structured accounting protocols manage your financial tracking behind the scenes.",
            icon: <Calculator className="w-5 h-5" />,
            borderHover: "hover:border-[#001eff]",
            shadowHover: "hover:shadow-[0_15px_30px_rgba(0,30,255,0.08)]"
        },
        {
            title: "Plug-and-Play Payroll",
            desc: "Deploy localized compensation distributions, regional tax deductions, and contract payouts seamlessly without allocating any internal administrative hours.",
            icon: <Briefcase className="w-5 h-5" />,
            borderHover: "hover:border-[#1ed796]",
            shadowHover: "hover:shadow-[0_15px_30px_rgba(30,215,150,0.12)]"
        },
        {
            title: "Operational Administration",
            desc: "From vendor processing loops to documentation management and regulatory filing preparation, we absorb your heavy day-to-day corporate burdens.",
            icon: <LineChart className="w-5 h-5" />,
            borderHover: "hover:border-slate-800",
            shadowHover: "hover:shadow-[0_15px_30px_rgba(30,41,59,0.08)]"
        }
    ];

    const pipelineSteps = [
        { num: "01", title: "Connect Your Workflow", text: "You handover access to your operational parameters, expense channels, or baseline bookkeeping dashboards securely." },
        { num: "02", title: "RT Absorbs the Load", text: "Our integrated administrative engine executes day-to-day data entry, payroll processing, and asset auditing protocols autonomously." },
        { num: "03", title: "Focus on Expansion", text: "You receive clean, regular compliance summaries and zero-error corporate ledgers while focusing entirely on growing core market revenue." }
    ];

    const faqData = [
        {
            q: "How fast can we deploy RT's plug-and-play administrative solutions?",
            a: "We initiate onboarding immediately. Within days, our internal operations squad maps your existing financial platforms, structures validation routines, and takes over recurring administrative workflows seamlessly."
        },
        {
            q: "What security frameworks protect our corporate bookkeeping records?",
            a: "We implement ironclad protocol structures. Your operational books, ledger transfers, and payroll pipelines are isolated under strict enterprise-grade privacy boundaries, non-disclosure agreements, and encrypted asset lockers."
        },
        {
            q: "Does our team need to oversee daily data entries or account reconciliations?",
            a: "Not at all. We completely eliminate micro-management dependencies. Our dedicated administrative leads supervise all data processing, balance sheets, and transaction logs, leaving your calendar free."
        },
        {
            q: "How does RT handle regional compliance adjustments during financial cycles?",
            a: "Our core framework updates automatically. We monitor changing corporate guidelines, statutory filing adjustments, and insurance requirements, adapting your operational pipeline to keep your entity perfectly risk-free."
        }
    ];

    return (
        <>
            <Navbar />
            <main className="w-full bg-[#f8fafc] text-[#1e293b] overflow-x-hidden">

                <section className="w-full min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-[#001eff]/5 via-white to-[#1ed796]/5 px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto text-center space-y-8 py-16">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1ed796]/10 text-[#1ed796] text-xs font-black uppercase tracking-wider">
                            <ShieldAlert className="w-3.5 h-3.5" /> Frictionless Back Office Operations
                        </span>
                        <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-black tracking-tight leading-[1.05] max-w-4xl mx-auto text-[#1e293b]">
                            Streamline Your Workflow. Offload the Details to Our <span className="text-[#001eff]">Administrative Solutions</span>
                        </h1>
                        <p className="text-gray-600 text-base sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                            Bypass the operational bottleneck of managing internal books, ledger processing, and multi-tier payroll networks. We drive the administrative engine so you can scale your core business.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <Link href="/contact" className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto bg-[#001eff] hover:bg-[#1ed796] text-white font-black text-sm px-8 py-4 rounded-xl shadow-lg shadow-[#001eff]/20 transition-colors duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer">
                                    Automate My Operations <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </Link>
                            <a href="#operational-pipeline" className="w-full sm:w-auto text-center text-sm font-black text-[#1e293b] hover:text-[#001eff] transition-colors py-3 px-6">
                                The Management Framework
                            </a>
                        </div>
                    </div>
                </section>

                <section className="w-full py-20 bg-white px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto space-y-12">
                        <div className="text-left max-w-2xl">
                            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1e293b]">
                                Managed Administrative Systems, Tailored to You
                            </h2>
                            <p className="text-gray-500 text-sm sm:text-base font-medium mt-2">
                                Stop wasting elite leadership hours balancing spreadsheets. Leverage our pre-configured back office infrastructure to maintain absolute financial precision.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {coreServices.map((service, index) => (
                                <div
                                    key={index}
                                    className={`bg-[#f8fafc] p-8 rounded-2xl border-b-4 border-transparent ${service.borderHover} ${service.shadowHover} transform hover:scale-[1.03] transition-all duration-300 space-y-4`}
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[#001eff] text-white flex items-center justify-center shadow-md shadow-[#001eff]/10">
                                        {service.icon}
                                    </div>
                                    <h3 className="font-black text-xl text-slate-800">{service.title}</h3>
                                    <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
                                        {service.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="operational-pipeline" className="w-full py-20 bg-[#f8fafc] px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-4 space-y-4">
                            <h2 className="text-3xl font-black tracking-tight text-[#1e293b]">
                                The Complete Operational Engine
                            </h2>
                            <p className="text-gray-500 text-sm font-medium leading-relaxed">
                                We establish an absolute separation between business development and administrative compliance, ensuring zero-error operations.
                            </p>
                        </div>

                        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {pipelineSteps.map((step, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 space-y-3 relative overflow-hidden shadow-sm">
                                    <span className="absolute -top-4 -right-2 text-5xl font-black text-slate-100/70 select-none">
                                        {step.num}
                                    </span>
                                    <h4 className="font-black text-base text-slate-800 relative z-10">{step.title}</h4>
                                    <p className="text-xs text-gray-400 font-medium leading-relaxed relative z-10">
                                        {step.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="w-full py-16 bg-white px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto text-center space-y-12">
                        <div className="space-y-2 max-w-xl mx-auto">
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1e293b]">
                                Flat Financial Structures
                            </h2>
                            <p className="text-gray-500 text-sm font-medium">
                                Transparent milestone processing metrics built around continuous stability and enterprise account protection.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                            <div className="bg-[#f8fafc] p-6 rounded-xl border-b-4 border-[#1ed796] hover:border-[#001eff] shadow-sm hover:shadow-[0_15px_30px_rgba(0,30,255,0.08)] transform hover:scale-[1.03] transition-all duration-300 space-y-3 text-center">
                                <div className="w-10 h-10 rounded-full bg-[#1ed796]/10 flex items-center justify-center text-[#1ed796] mx-auto mb-2">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <h4 className="font-black text-base text-slate-800">Secure Settlement Routing</h4>
                                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                                    Clear standard corporate billing statements and ongoing admin retainers safely using enterprise-grade US bank registries.
                                </p>
                            </div>

                            <div className="bg-[#f8fafc] p-6 rounded-xl border-b-4 border-[#001eff] hover:border-[#1ed796] shadow-sm hover:shadow-[0_15px_30px_rgba(30,215,150,0.12)] transform hover:scale-[1.03] transition-all duration-300 space-y-3 text-center">
                                <div className="w-10 h-10 rounded-full bg-[#001eff]/10 flex items-center justify-center text-[#001eff] mx-auto mb-2">
                                    <Zap className="w-5 h-5" />
                                </div>
                                <h4 className="font-black text-base text-slate-800">Predictable Flat Billing</h4>
                                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                                    Absolutely no variable micro-charges, administrative processing updates, or surprise invoice extensions. What is signed is final.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full py-16 bg-[#f8fafc] px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1140px] mx-auto space-y-10">
                        <div className="text-center space-y-1">
                            <HelpCircle className="w-7 h-7 text-[#1ed796] mx-auto mb-1" />
                            <h3 className="text-2xl sm:text-3xl font-black text-[#1e293b] tracking-tight">Frequently Asked Questions</h3>
                            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Administrative frameworks demystified</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                            {faqData.map((item, idx) => {
                                const isCurrentOpen = openFaq === idx;
                                return (
                                    <div
                                        key={idx}
                                        className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300"
                                    >
                                        <button
                                            onClick={() => toggleFaq(idx)}
                                            className="w-full p-5 flex items-center justify-between gap-4 text-left font-black text-sm sm:text-base text-slate-800 select-none cursor-pointer"
                                        >
                                            <span>{item.q}</span>
                                            <div className="flex-shrink-0">
                                                {isCurrentOpen ? (
                                                    <div className="w-7 h-7 rounded-full bg-[#1ed796] flex items-center justify-center text-white transition-colors duration-300">
                                                        <Minus className="w-4 h-4 stroke-[3px]" />
                                                    </div>
                                                ) : (
                                                    <div className="w-7 h-7 rounded-full bg-[#001eff] flex items-center justify-center text-white transition-colors duration-300">
                                                        <Plus className="w-4 h-4 stroke-[3px]" />
                                                    </div>
                                                )}
                                            </div>
                                        </button>

                                        <div
                                            className={`transition-all duration-300 ease-in-out ${isCurrentOpen ? 'max-h-[220px] border-t border-slate-50 opacity-100' : 'max-h-0 opacity-0'
                                                } overflow-hidden`}
                                        >
                                            <p className="p-5 text-xs sm:text-sm text-gray-500 font-medium leading-relaxed bg-slate-50/50">
                                                {item.a}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className="w-full py-16 bg-[#001eff] text-white px-6 md:px-10 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-[#1ed796] opacity-10 rounded-full blur-3xl transform translate-x-20 -translate-y-10" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full blur-2xl transform -translate-x-20 translate-y-10" />

                    <div className="w-full max-w-[600px] mx-auto space-y-6 relative z-10">
                        <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                            Ready to Offload Your Administrative Overhead?
                        </h2>
                        <p className="text-white/80 text-sm sm:text-base font-medium max-w-md mx-auto leading-relaxed">
                            Delegate your bookkeeping, account reporting, and payroll tracking completely to RT's autonomous systems.
                        </p>
                        <div className="pt-2">
                            <Link href="/contact">
                                <button className="bg-[#1ed796] hover:bg-white text-white hover:text-[#1ed796] font-black text-xs tracking-wider uppercase px-8 py-3.5 rounded-xl transition-colors duration-300 shadow-md active:scale-95 cursor-pointer">
                                    Deploy Plug-and-Play Admin Now
                                </button>
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
        </>
    );
}