'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
    CheckCircle2, ShieldCheck, Compass, Target, Rocket,
    Cpu, Globe2, Layers, ArrowRight, ChevronRight,
    Sparkles, HelpCircle, HardDrive, RefreshCw, BarChart3
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ScrollReveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
                duration: 0.4,
                delay: delay,
                ease: [0.215, 0.610, 0.355, 1.000]
            }}
        >
            {children}
        </motion.div>
    );
};

export default function WhyRTPage() {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    const [activePillar, setActivePillar] = useState<number>(0);

    const pageRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: pageRef,
        offset: ["start start", "end end"]
    });

    const springConfig = { stiffness: 80, damping: 25, mass: 0.5 };

    const yCard1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -120]), springConfig);
    const yCard2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, 80]), springConfig);
    const yCard3 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -60]), springConfig);
    const yCard4 = useSpring(useTransform(scrollYProgress, [0, 1], [0, 140]), springConfig);

    const yPhase1 = useSpring(useTransform(scrollYProgress, [0.2, 0.8], [0, -50]), springConfig);
    const yPhase2 = useSpring(useTransform(scrollYProgress, [0.2, 0.8], [0, 40]), springConfig);
    const yPhase3 = useSpring(useTransform(scrollYProgress, [0.2, 0.8], [0, -30]), springConfig);

    const corePillars = [
        {
            title: "01 / Zero Administrative Friction",
            heading: "We Handle The Liabilities. You Own The Velocity.",
            desc: "Bypass the messy operational realities of international scaling. From compliance frameworks and multi-currency tax nodes to secure corporate banking channels, RT acts as an absolute legal and logistical shield for your company.",
            stat: "99.8%",
            statLabel: "SLA Operational Compliance"
        },
        {
            title: "02 / Elite Structural Vetting",
            heading: "Not a Marketplace. An Institutional Pipeline.",
            desc: "Stop filter-browsing through unfiltered resumes on public freelancer websites. Our internal screening matrix subjects specialists to intense role-alignment loops, live technical challenges, and strict communication audits before placement.",
            stat: "Top 1%",
            statLabel: "Engineers Retained & Mapped"
        },
        {
            title: "03 / Immediate Source Autonomy",
            heading: "Native Repository Control From Hour One",
            desc: "Your data privacy and product source layouts are locked down immediately under solid corporate US security parameters. Complete intellectual property rights transfer over natively directly inside your target Jira/Slack sprints.",
            stat: "100%",
            statLabel: "Immediate IP Transfers"
        }
    ];

    const strategyGrid = [
        {
            title: "Global Compliance Nodes",
            desc: "Complete shielding against cross-border operational overheads, local international policies, and payroll liabilities.",
            icon: <Globe2 className="w-5 h-5 text-[#001eff]" />,
            hoverBorder: "border-[#001eff]"
        },
        {
            title: "Algorithmic Matching",
            desc: "We align domain technical specialists into your active sprints within 7 to 14 standard calendar business days.",
            icon: <Cpu className="w-5 h-5 text-[#1ed796]" />,
            hoverBorder: "border-[#1ed796]"
        },
        {
            title: "Cryptographic Directories",
            desc: "Your source repositories, financial allocations, and user bases are fully segregated under isolated data blocks.",
            icon: <HardDrive className="w-5 h-5 text-[#001eff]" />,
            hoverBorder: "border-[#001eff]"
        },
        {
            title: "Dynamic Swapping Guard",
            desc: "Scale up resources or fine-tune team bandwidth smoothly with a flexible, low-friction 30-day structural notice loop.",
            icon: <RefreshCw className="w-5 h-5 text-[#1ed796]" />,
            hoverBorder: "border-[#1ed796]"
        }
    ];

    return (
        <div ref={pageRef}>
            <Navbar />
            <main className="w-full bg-[#f8fafc] text-[#1e293b] overflow-x-hidden antialiased">

                <section className="w-full min-h-[85vh] flex items-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-6 md:px-10 py-24 relative text-white">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,30,255,0.12),transparent_45%)] select-none pointer-events-none" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(30,215,150,0.06),transparent_40%)] select-none pointer-events-none" />

                    <div className="w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                        <div className="lg:col-span-7 space-y-6 text-left">
                            <ScrollReveal>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#1ed796] text-xs font-black tracking-widest uppercase mb-3">
                                    <Sparkles className="w-3.5 h-3.5" /> The Ultimate Paradigm
                                </span>
                                <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-black tracking-tight leading-[0.98]">
                                    Why Enterprises Scale With <span className="bg-gradient-to-r from-[#001eff] to-[#1ed796] bg-clip-text text-transparent">RT Frameworks</span>
                                </h1>
                            </ScrollReveal>

                            <ScrollReveal delay={0.15}>
                                <p className="text-slate-400 text-base sm:text-xl font-medium max-w-xl leading-relaxed">
                                    We eliminated the operational fragmentation of traditional outsourcing models. No micromanagement clusters. No recruitment overhead bottlenecks. Just raw engineering execution.
                                </p>
                            </ScrollReveal>

                            <ScrollReveal delay={0.3}>
                                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                                    <Link href="/contact" className="w-full sm:w-auto">
                                        <button className="w-full sm:w-auto bg-[#001eff] hover:bg-[#1ed796] text-white font-black text-xs tracking-wider uppercase px-8 py-4 rounded-xl shadow-lg hover:shadow-[#1ed796]/20 transition-all duration-300 transform active:scale-[0.98] cursor-pointer">
                                            Initiate Onboarding Protocol
                                        </button>
                                    </Link>
                                    <Link href="/services" className="w-full sm:w-auto">
                                        <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black text-xs tracking-wider uppercase px-8 py-4 rounded-xl transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 group">
                                            Analyze Service Matrices <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </Link>
                                </div>
                            </ScrollReveal>
                        </div>

                        <div className="lg:col-span-5 grid grid-cols-2 gap-4 relative group/grid pt-8 lg:pt-0">

                            <motion.div
                                style={{ y: yCard1 }}
                                className="p-6 bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#1ed796]/50 rounded-2xl backdrop-blur-md space-y-2 transform hover:-translate-y-2 hover:rotate-[-0.5deg] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-xl relative overflow-hidden group/card1"
                            >
                                <div className="absolute top-0 left-0 w-0 h-[3px] bg-[#1ed796] transition-all duration-500 ease-out group-hover/card1:w-full" />
                                <div className="absolute -inset-px bg-gradient-to-br from-[#1ed796]/10 to-transparent opacity-0 group-hover/card1:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
                                <div className="relative z-10">
                                    <h3 className="text-3xl sm:text-4xl font-black text-[#1ed796] tracking-tight group-hover/card1:scale-[1.03] transition-transform duration-300 origin-left">
                                        14 Days
                                    </h3>
                                    <p className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider mt-1 group-hover/card1:text-white transition-colors duration-300">
                                        Max Resource Deployment
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                style={{ y: yCard2 }}
                                className="p-6 bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-white/40 rounded-2xl backdrop-blur-md space-y-2 mt-6 transform hover:-translate-y-1 hover:rotate-[0.5deg] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-xl relative overflow-hidden group/card2"
                            >
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-0 bg-white transition-all duration-500 ease-out group-hover/card2:h-3/5 rounded-r" />
                                <div className="relative z-10">
                                    <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight group-hover/card2:text-slate-200 transition-colors duration-300">
                                        Zero
                                    </h3>
                                    <p className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">
                                        Compliance Liability
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                style={{ y: yCard3 }}
                                className="p-6 bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-white/40 rounded-2xl backdrop-blur-md space-y-2 pt-6 transform hover:-translate-y-2 hover:rotate-[-0.5deg] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-xl relative overflow-hidden group/card3"
                            >
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-0 bg-white transition-all duration-500 ease-out group-hover/card3:h-3/5 rounded-l" />
                                <div className="relative z-10">
                                    <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight group-hover/card3:tracking-wide transition-all duration-300">
                                        100%
                                    </h3>
                                    <p className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">
                                        Native Git/Slack Flow
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                style={{ y: yCard4 }}
                                className="p-6 bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#001eff]/50 rounded-2xl backdrop-blur-md space-y-2 mt-6 transform hover:-translate-y-2 hover:rotate-[0.5deg] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] shadow-xl relative overflow-hidden group/card4"
                            >
                                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#001eff] transition-all duration-500 ease-out group-hover/card4:w-full" />
                                <div className="absolute -inset-px bg-gradient-to-br from-[#001eff]/10 to-transparent opacity-0 group-hover/card4:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
                                <div className="relative z-10">
                                    <h3 className="text-3xl sm:text-4xl font-black text-[#001eff] tracking-tight group-hover/card4:scale-[1.03] transition-transform duration-300 origin-left">
                                        Linear
                                    </h3>
                                    <p className="text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider mt-1 group-hover/card4:text-white transition-colors duration-300">
                                        Flat-Rate Predictability
                                    </p>
                                </div>
                            </motion.div>

                        </div>
                    </div>
                </section>

                <section className="w-full py-16 bg-white border-b border-slate-100 px-6 md:px-10">
                    <div className="w-full max-w-[1000px] mx-auto text-center space-y-4">
                        <ScrollReveal>
                            <span className="text-[11px] font-black text-[#001eff] tracking-widest uppercase block">The Core Difference</span>
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-snug mt-2">
                                "We do not build generic freelance lists. We engineer autonomous technical ecosystems that match your production architecture precisely."
                            </h2>
                        </ScrollReveal>
                    </div>
                </section>

                <section className="w-full py-24 bg-[#f8fafc] border-b border-slate-100 px-6 md:px-10">
                    <div className="w-full max-w-[1240px] mx-auto space-y-16">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                            <div className="lg:col-span-7 space-y-2">
                                <ScrollReveal>
                                    <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">The Structural Anchors</h2>
                                    <p className="text-sm sm:text-base text-gray-500 font-medium mt-1">Click through the foundational paradigms that dictate our engineering execution parameters.</p>
                                </ScrollReveal>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                            <div className="lg:col-span-5 space-y-3">
                                {corePillars.map((pillar, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActivePillar(index)}
                                        className={`w-full p-6 text-left rounded-2xl transition-all duration-300 border cursor-pointer block ${activePillar === index
                                            ? 'bg-white border-slate-200 shadow-sm text-[#001eff]'
                                            : 'bg-transparent border-transparent text-gray-500 hover:text-slate-950'
                                            }`}
                                    >
                                        <h4 className="text-sm sm:text-base font-black tracking-tight">{pillar.title.split(' / ')[1]}</h4>
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">{pillar.title.split(' / ')[0]}</p>
                                    </button>
                                ))}
                            </div>

                            <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm space-y-8 min-h-[340px] flex flex-col justify-between">
                                <div className="space-y-4">
                                    <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight">
                                        {corePillars[activePillar].heading}
                                    </h3>
                                    <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
                                        {corePillars[activePillar].desc}
                                    </p>
                                </div>

                                <div className="pt-6 border-t border-slate-100 flex items-center gap-8">
                                    <div>
                                        <h4 className="text-3xl font-black text-slate-950">{corePillars[activePillar].stat}</h4>
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">{corePillars[activePillar].statLabel}</p>
                                    </div>
                                    <div className="ml-auto">
                                        <Link href="/contact">
                                            <span className="text-xs font-black text-[#001eff] hover:text-[#1ed796] transition-colors flex items-center gap-1 cursor-pointer group">
                                                Audit This Parameter <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full py-24 bg-white border-b border-slate-100 px-6 md:px-10">
                    <div className="w-full max-w-[1240px] mx-auto space-y-16">
                        <div className="text-center max-w-xl mx-auto space-y-2">
                            <ScrollReveal>
                                <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider bg-slate-100 px-2.5 py-1 rounded-full text-slate-800 mb-2">
                                    <Compass className="w-3 h-3 text-[#001eff]" /> System Framework Metrics
                                </span>
                                <h2 className="text-3xl font-black text-slate-950 tracking-tight">Our Operational Vectors</h2>
                                <p className="text-sm text-gray-500 font-medium mt-1">How we preserve architecture alignment across distributed engineering timelines.</p>
                            </ScrollReveal>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {strategyGrid.map((item, index) => (
                                <div
                                    key={index}
                                    onMouseEnter={() => setHoveredCard(index)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                    className={`p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between space-y-6 ${hoveredCard === index
                                        ? `${item.hoverBorder} bg-white shadow-md translate-y-[-4px]`
                                        : 'border-slate-100/80 bg-[#f8fafc]'
                                        }`}
                                >
                                    <div className="space-y-4">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${hoveredCard === index ? 'bg-slate-950 text-white' : 'bg-white shadow-sm'
                                            }`}>
                                            {item.icon}
                                        </div>
                                        <h3 className="text-lg font-black text-slate-950 tracking-tight">{item.title}</h3>
                                        <p className="text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                    <div className="pt-2">
                                        <span className={`text-[10px] font-black tracking-wider uppercase flex items-center gap-0.5 transition-colors duration-300 ${hoveredCard === index
                                            ? item.hoverBorder.replace('border-', 'text-')
                                            : 'text-gray-400'
                                            }`}>
                                            Structural Node <ChevronRight className="w-3.5 h-3.5" />
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="w-full py-24 bg-[#f8fafc] border-b border-slate-100 px-6 md:px-10">
                    <div className="w-full max-w-[1140px] mx-auto space-y-16">
                        <div className="text-center max-w-xl mx-auto space-y-2">
                            <ScrollReveal>
                                <h2 className="text-3xl font-black text-slate-950 tracking-tight">The 3-Step Vetting Loop</h2>
                                <p className="text-sm text-gray-500 font-medium mt-1">How we filter raw market technical specs into production-grade assets.</p>
                            </ScrollReveal>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">

                            <motion.div
                                style={{ y: yPhase1 }}
                                className="bg-white p-8 rounded-2xl border border-slate-100 space-y-4 shadow-sm relative group hover:border-slate-300 transition-colors"
                            >
                                <div className="absolute -top-4 left-6 px-3 py-1 bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest rounded-md">
                                    Phase 01
                                </div>
                                <h3 className="text-xl font-black text-slate-950 pt-2 tracking-tight">Cognitive & Communications Audit</h3>
                                <p className="text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
                                    We reject 85% of applicants based on fluid reasoning mechanics, cultural synchronization, and collaborative technical alignment loops.
                                </p>
                            </motion.div>

                            <motion.div
                                style={{ y: yPhase2 }}
                                className="bg-white p-8 rounded-2xl border border-slate-100 space-y-4 shadow-sm relative group hover:border-slate-300 transition-colors"
                            >
                                <div className="absolute -top-4 left-6 px-3 py-1 bg-[#001eff] text-white text-[10px] font-black uppercase tracking-widest rounded-md">
                                    Phase 02
                                </div>
                                <h3 className="text-xl font-black text-slate-950 pt-2 tracking-tight">Real-Time Sandbox Sprints</h3>
                                <p className="text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
                                    Candidates build custom real-time application layouts under sandbox pressure. Code clean-up loops and logic constraints are audited heavily.
                                </p>
                            </motion.div>

                            <motion.div
                                style={{ y: yPhase3 }}
                                className="bg-white p-8 rounded-2xl border border-slate-100 space-y-4 shadow-sm relative group hover:border-slate-300 transition-colors"
                            >
                                <div className="absolute -top-4 left-6 px-3 py-1 bg-[#1ed796] text-slate-950 text-[10px] font-black uppercase tracking-widest rounded-md">
                                    Phase 03
                                </div>
                                <h3 className="text-xl font-black text-slate-950 pt-2 tracking-tight">Secure Onboarding Anchor</h3>
                                <p className="text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
                                    Engineers enter structured NDA, corporate privacy shielding protocols, and native tooling integrations before alignment mapping sign-off.
                                </p>
                            </motion.div>

                        </div>
                    </div>
                </section>

                <section className="w-full py-24 bg-white border-b border-slate-100 px-6 md:px-10">
                    <div className="w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-6 space-y-6">
                            <div className="space-y-2">
                                <ScrollReveal>
                                    <span className="text-[11px] font-black text-[#1ed796] tracking-wider uppercase block">Institutional Protections</span>
                                    <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight mt-2">
                                        A Legal Shield Built For Enterprise Peace of Mind
                                    </h2>
                                </ScrollReveal>
                            </div>
                            <ScrollReveal delay={0.1}>
                                <p className="text-gray-500 text-sm sm:text-base font-medium leading-relaxed">
                                    Scaling technical workforces shouldn't complicate your internal legal architecture. RT operates strictly under institutional frameworks, keeping your data barriers completely airtight.
                                </p>
                            </ScrollReveal>

                            <div className="space-y-3.5 pt-2">
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-[#1ed796] flex-shrink-0" />
                                    <span className="text-sm font-black text-slate-800">100% Comprehensive Corporate IP Allocation Contracts</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-[#1ed796] flex-shrink-0" />
                                    <span className="text-sm font-black text-slate-800">Secure US Financial Banking Invoicing & Settlement Nodes</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-[#1ed796] flex-shrink-0" />
                                    <span className="text-sm font-black text-slate-800">Rigid Multi-Tier NDA Barriers Encoding Trade Protection Secrets</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-6 bg-slate-950 p-8 md:p-10 rounded-3xl text-white space-y-6 relative overflow-hidden shadow-xl">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-[#001eff]/10 rounded-bl-full" />
                            <div className="space-y-2">
                                <span className="text-[9px] font-black tracking-widest uppercase text-slate-500 block">Security Protocol</span>
                                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">System Liability Matrix</h3>
                            </div>

                            <div className="divide-y divide-slate-800 text-xs font-semibold">
                                <div className="py-3 flex justify-between">
                                    <span className="text-slate-400">Payroll Compliance Tracking</span>
                                    <span className="text-[#1ed796] font-bold">Managed by RT</span>
                                </div>
                                <div className="py-3 flex justify-between">
                                    <span className="text-slate-400">International Legal Protections</span>
                                    <span className="text-[#1ed796] font-bold">100% Risk Isolated</span>
                                </div>
                                <div className="py-3 flex justify-between">
                                    <span className="text-slate-400">Source Repository Rights</span>
                                    <span className="text-white font-bold">Native Enterprise Owns</span>
                                </div>
                                <div className="py-3 flex justify-between">
                                    <span className="text-slate-400">Dynamic Engineer Swaps</span>
                                    <span className="text-white font-bold">30-Day Notice Buffer</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full py-20 bg-gradient-to-r from-[#001eff] to-[#0417b3] text-white px-6 md:px-10 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-72 h-72 bg-[#1ed796] opacity-10 rounded-full blur-3xl select-none pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-white opacity-5 rounded-full blur-3xl select-none pointer-events-none" />

                    <div className="w-full max-w-[700px] mx-auto space-y-6 relative z-10">
                        <ScrollReveal>
                            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                                Stop Managing Headaches. Start Scaling Pipelines.
                            </h2>
                            <p className="text-white/80 text-sm sm:text-base font-medium max-w-xl mx-auto leading-relaxed mt-3">
                                Connect with our master allocation structuralists to deploy elite, vetted engineering firepower into your dynamic sprints today.
                            </p>
                        </ScrollReveal>
                        <div className="pt-2">
                            <Link href="/contact">
                                <button className="bg-[#1ed796] hover:bg-white text-white hover:text-[#1ed796] font-black text-xs tracking-wider uppercase px-8 py-4 rounded-xl transition-all duration-300 shadow-md active:scale-95 cursor-pointer">
                                    Map Your Custom Roadmap
                                </button>
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}