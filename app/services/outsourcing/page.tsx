'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Megaphone, ArrowRight, Layers, Paintbrush, Code, ShieldCheck, Zap, Plus, Minus, HelpCircle, Target, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function OutsourcingPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const coreServices = [
        {
            title: "Result-Driven Engineering",
            desc: "Leave the architecture planning and operational complexities to us. We build scalable digital builds, tools, and platforms mapped precisely to your output milestones.",
            icon: <Code className="w-5 h-5" />,
            borderHover: "hover:border-[#001eff]",
            shadowHover: "hover:shadow-[0_15px_30px_rgba(0,30,255,0.08)]"
        },
        {
            title: "Managed Creative Deliverables",
            desc: "Continuous high-end UI systems, asset mockups, and strategic branding workflows deployed regularly without you needing to oversee internal production pipelines.",
            icon: <Paintbrush className="w-5 h-5" />,
            borderHover: "hover:border-[#1ed796]",
            shadowHover: "hover:shadow-[0_15px_30px_rgba(30,215,150,0.12)]"
        },
        {
            title: "Turnkey Enterprise Products",
            desc: "From standalone technical automations to heavy operational software infrastructure, we deliver fully realized products tailored exactly to your goals.",
            icon: <Layers className="w-5 h-5" />,
            borderHover: "hover:border-slate-800",
            shadowHover: "hover:shadow-[0_15px_30px_rgba(30,41,59,0.08)]"
        }
    ];

    const pipelineSteps = [
        { num: "01", title: "Define the Project Scope", text: "You share the core specifications, desired capabilities, and final product expectations. No talent hunting required on your end." },
        { num: "02", title: "Autonomous Execution", text: "RT strategically aligns the right backend talent and assets behind the scenes to engineer your build under absolute privacy shields." },
        { num: "03", title: "Guaranteed Shipment", text: "You receive the complete, fully reviewed product ecosystem. Zero management overhead, just polished commercial results." }
    ];

    const faqData = [
        {
            q: "How does RT ensure premium product delivery without my operational involvement?",
            a: "We take total ownership of the delivery lifecycle. Our internal project managers supervise every code script and design sprint, guaranteeing your final asset meets enterprise quality standard protocols seamlessly."
        },
        {
            q: "Can we mix multiple digital requirements into a single outsourcing scope?",
            a: "Yes. Our agile infrastructure allows you to blend full-stack web engineering, specialized interface design, and custom automation layers into a unified, outcome-focused delivery roadmap."
        },
        {
            q: "Who handles resource replacements if a project milestone expands?",
            a: "RT manages all capacity parameters internally. Because you are buying the final product milestone rather than paying for individual hours, resource balancing is handled completely on our side at zero extra cost."
        },
        {
            q: "What framework is used to verify final code quality?",
            a: "Every deliverable goes through our central testing environments. We perform automated functional tests, cross-browser audits, and strict asset evaluations before initiating the formal handover to your repositories."
        }
    ];

    return (
        <>
            <Navbar />
            <main className="w-full bg-[#f8fafc] text-[#1e293b] overflow-x-hidden">

                <section className="w-full min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-[#001eff]/5 via-white to-[#1ed796]/5 px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto text-center space-y-8 py-16">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1ed796]/10 text-[#1ed796] text-xs font-black uppercase tracking-wider">
                            <Target className="w-3.5 h-3.5" /> Hands-Free Project Shipments
                        </span>
                        <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-black tracking-tight leading-[1.05] max-w-4xl mx-auto text-[#1e293b]">
                            Focus on Results. Leave the Execution Details to <span className="text-[#001eff]">Outsourced Teams</span>
                        </h1>
                        <p className="text-gray-600 text-base sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                            Stop tracking daily micro-tasks or worrying about individual resources. Whether it is web systems, creative designs, or custom software, we build and deliver exactly what your business demands.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <Link href="/contact" className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto bg-[#001eff] hover:bg-[#1ed796] text-white font-black text-sm px-8 py-4 rounded-xl shadow-lg shadow-[#001eff]/20 transition-colors duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer">
                                    Launch My Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </Link>
                            <a href="#delivery-pipeline" className="w-full sm:w-auto text-center text-sm font-black text-[#1e293b] hover:text-[#001eff] transition-colors py-3 px-6">
                                The Delivery Protocol
                            </a>
                        </div>
                    </div>
                </section>

                <section className="w-full py-20 bg-white px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto space-y-12">
                        <div className="text-left max-w-2xl">
                            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1e293b]">
                                Managed Milestones, Built Without the Friction
                            </h2>
                            <p className="text-gray-500 text-sm sm:text-base font-medium mt-2">
                                Bypass the stress of sourcing specialized profiles. We mobilize our internal studio infrastructure to hand over fully verified digital assets.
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

                <section id="delivery-pipeline" className="w-full py-20 bg-[#f8fafc] px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-4 space-y-4">
                            <h2 className="text-3xl font-black tracking-tight text-[#1e293b]">
                                The Complete Output Pipeline
                            </h2>
                            <p className="text-gray-500 text-sm font-medium leading-relaxed">
                                We decouple management from engineering. You hand over the product vision, and our integrated ecosystem converts it into functional architecture.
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
                                Clear Commercial Parameters
                            </h2>
                            <p className="text-gray-500 text-sm font-medium">
                                Transparent milestone clearings built around complete accountability and secure processing frameworks.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                            <div className="bg-[#f8fafc] p-6 rounded-xl border-b-4 border-[#1ed796] hover:border-[#001eff] shadow-sm hover:shadow-[0_15px_30px_rgba(0,30,255,0.08)] transform hover:scale-[1.03] transition-all duration-300 space-y-3 text-center">
                                <div className="w-10 h-10 rounded-full bg-[#1ed796]/10 flex items-center justify-center text-[#1ed796] mx-auto mb-2">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <h4 className="font-black text-base text-slate-800">Verified US Banking</h4>
                                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                                    Process layout setups and contract sign-offs cleanly directly into our enterprise corporate US checking environments with full audit tracking.
                                </p>
                            </div>

                            <div className="bg-[#f8fafc] p-6 rounded-xl border-b-4 border-[#001eff] hover:border-[#1ed796] shadow-sm hover:shadow-[0_15px_30px_rgba(30,215,150,0.12)] transform hover:scale-[1.03] transition-all duration-300 space-y-3 text-center">
                                <div className="w-10 h-10 rounded-full bg-[#001eff]/10 flex items-center justify-center text-[#001eff] mx-auto mb-2">
                                    <Zap className="w-5 h-5" />
                                </div>
                                <h4 className="font-black text-base text-slate-800">Flat Deliverable Pricing</h4>
                                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                                    Pay exclusively for mapped results aligned inside your initial agreement. No administrative variable items or unannounced fee rollouts.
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
                            <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Outsourcing mechanics clarified</p>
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
                            Have a Product Blueprint Ready to Build?
                        </h2>
                        <p className="text-white/80 text-sm sm:text-base font-medium max-w-md mx-auto leading-relaxed">
                            Hand over the project requirements completely to RT. We navigate the execution stacks, handle timelines, and deploy verified builds.
                        </p>
                        <div className="pt-2">
                            <Link href="/contact">
                                <button className="bg-[#1ed796] hover:bg-white text-white hover:text-[#1ed796] font-black text-xs tracking-wider uppercase px-8 py-3.5 rounded-xl transition-colors duration-300 shadow-md active:scale-95 cursor-pointer">
                                    Delegate Project Execution
                                </button>
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
        </>
    );
}