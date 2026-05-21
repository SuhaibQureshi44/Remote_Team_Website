'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Users, Briefcase, BarChart3, ShieldCheck, ArrowUpRight,
    Layers, Search, Cpu, Globe2, MessageSquare, ExternalLink,
    Sparkles, CheckCircle2, ChevronRight
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Framer Motion Scroll Reveal Component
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

export default function ClientsPage() {
    const [activeTab, setActiveTab] = useState<string>('all');
    const [hoveredLedger, setHoveredLedger] = useState<number | null>(null);
    const [isWidgetHovered, setIsWidgetHovered] = useState<boolean>(false);

    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: scrollContainerRef,
        offset: ["start end", "end start"]
    });

    const moveLeft = useTransform(scrollYProgress, [0, 1], [-40, 40]);
    const moveRight = useTransform(scrollYProgress, [0, 1], [40, -40]);

    const industries = [
        { id: 'all', label: 'All Deployments' },
        { id: 'fintech', label: 'Fintech & Scale' },
        { id: 'ai', label: 'AI & Data Nodes' },
        { id: 'saas', label: 'Enterprise SaaS' }
    ];

    const caseStudies = [
        {
            id: 1,
            category: 'fintech',
            client: 'Apex Alpha Capital',
            scale: 'Series B Scaled',
            title: 'Architecting cross-border high-frequency micro-nodes across EMEA regions.',
            metrics: '+140% Dev Velocity',
            timeline: '4 Months',
            desc: 'We injected a dedicated 6-man senior engineering squad natively into their GitHub flow to rebuild legacy transaction settlement pipelines before compliance audit loops.',
            tech: ['Next.js', 'Go', 'AWS Node', 'PostgreSQL'],
            direction: 'left'
        },
        {
            id: 2,
            category: 'ai',
            client: 'Synthetix Neural Inc.',
            scale: 'Enterprise Node',
            title: 'Scaling dynamic text-to-video real-time model compilation arrays.',
            metrics: '40% Infra Save',
            timeline: '7 Months',
            desc: 'Re-engineered core sandbox environments and token caching pipelines, moving production data models into secure isolated architectural blocks.',
            tech: ['React.js', 'Python', 'C#', 'Docker'],
            direction: 'right'
        },
        {
            id: 3,
            category: 'saas',
            client: 'Veloce Logistics CRM',
            scale: 'Global Scale',
            title: 'Overhauling multi-tenant real-time routing trackers under 12ms latency loops.',
            metrics: '12ms Strict Latency',
            timeline: '3 Months',
            desc: 'Deployed a full-stack tactical team to clear active technical backlog debt and re-optimize Next.js layout structures for enterprise web speed.',
            tech: ['Next.js', 'TypeScript', 'Redis', 'MySQL'],
            direction: 'left'
        }
    ];

    return (
        <>
            <Navbar />
            <main className="w-full bg-[#f8fafc] text-[#1e293b] overflow-visible antialiased selection:bg-[#001eff]/10 selection:text-[#001eff]">

                <ScrollReveal>
                    <section className="w-full min-h-[80vh] flex items-center bg-[#f8fafc] border-b border-slate-200/60 px-6 md:px-10 py-20 relative overflow-hidden">
                        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#001eff]/5 rounded-full blur-[120px] select-none pointer-events-none mix-blend-multiply" />
                        <div className="absolute top-[30%] right-[15%] w-[400px] h-[400px] bg-[#1ed796]/4 rounded-full blur-[100px] select-none pointer-events-none mix-blend-multiply" />

                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_60%_at_60%_40%,#000_70%,transparent_100%)] opacity-[0.25] select-none pointer-events-none" />

                        <div className="w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

                            <div className="lg:col-span-7 space-y-6 text-left">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 text-white text-[10px] font-black tracking-widest uppercase shadow-md border border-slate-800">
                                    <Users className="w-3 h-3 text-[#1ed796]" /> Global Trust Ledger
                                </span>
                                <h1 className="text-4xl sm:text-6xl lg:text-[70px] font-black tracking-tight leading-[0.95] text-slate-950">
                                    Empowering Production Teams. <br />
                                    <span className="bg-gradient-to-r from-[#001eff] via-[#2563eb] to-[#1ed796] bg-clip-text text-transparent">Zero Management Friction.</span>
                                </h1>
                                <p className="text-slate-500 text-base sm:text-lg font-medium max-w-xl leading-relaxed">
                                    We don’t just hand over raw resources. We align dedicated technical infrastructure to clear backlogs, optimize APIs, and safeguard code repositories.
                                </p>
                                <div className="pt-4">
                                    <Link href="/contact" className="inline-block w-full sm:w-auto">
                                        <button className="w-full sm:w-auto bg-slate-950 hover:bg-[#001eff] text-white font-black text-xs tracking-wider uppercase px-8 py-4 rounded-xl transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group cursor-pointer">
                                            Audit Our Case Matrix
                                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                                        </button>
                                    </Link>
                                </div>
                            </div>

                            <div className="lg:col-span-5 relative">
                                <div
                                    onMouseEnter={() => setIsWidgetHovered(true)}
                                    onMouseLeave={() => setIsWidgetHovered(false)}
                                    className={`w-full bg-white/70 backdrop-blur-xl border rounded-3xl p-6 transition-all duration-500 ease-out space-y-6 relative overflow-hidden ${isWidgetHovered
                                            ? 'border-slate-950 shadow-[0_30px_60px_rgba(0,0,0,0.08)] scale-[1.01]'
                                            : 'border-slate-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.03)]'
                                        }`}
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#001eff]/5 to-transparent rounded-bl-full pointer-events-none" />

                                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-2 h-2 rounded-full bg-[#1ed796] ${isWidgetHovered ? 'animate-pulse' : ''}`} />
                                            <span className="text-[10px] font-black tracking-wider uppercase text-slate-400">RT Operational Core</span>
                                        </div>
                                        <div className="flex gap-1">
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className={`p-3.5 rounded-xl border transition-all duration-300 ${isWidgetHovered ? 'bg-[#001eff]/5 border-[#001eff]/10' : 'bg-[#f8fafc] border-slate-100'}`}>
                                            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                                                <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-[#001eff]" /> Apex Alpha Node</span>
                                                <span className="text-[10px] font-black text-[#1ed796] bg-[#1ed796]/10 px-1.5 py-0.5 rounded">ACTIVE</span>
                                            </div>
                                            <div className="w-full h-[4px] bg-slate-200/70 rounded-full mt-3 overflow-hidden">
                                                <motion.div
                                                    initial={{ width: '85%' }}
                                                    animate={isWidgetHovered ? { width: ['0%', '85%'] } : { width: '85%' }}
                                                    transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                                                    className="h-full bg-[#001eff] rounded-full"
                                                />
                                            </div>
                                        </div>

                                        <div className={`p-3.5 rounded-xl border transition-all duration-300 ${isWidgetHovered ? 'bg-[#1ed796]/5 border-[#1ed796]/10' : 'bg-[#f8fafc] border-slate-100'}`}>
                                            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                                                <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-[#1ed796]" /> Synthetix Model Array</span>
                                                <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">SYNCED</span>
                                            </div>
                                            <div className="w-full h-[4px] bg-slate-200/70 rounded-full mt-3 overflow-hidden">
                                                <motion.div
                                                    initial={{ width: '60%' }}
                                                    animate={isWidgetHovered ? { width: ['0%', '60%'] } : { width: '60%' }}
                                                    transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1], delay: 0.05 }}
                                                    className="h-full bg-[#1ed796] rounded-full"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </section>
                </ScrollReveal>

                <ScrollReveal>
                    <section className="w-full py-16 bg-slate-950 text-white px-6 md:px-10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-[#001eff]/10 rounded-full blur-3xl select-none pointer-events-none" />
                        <div className="w-full max-w-[1240px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {['$40M+', '4.9/5', '94%', '12M+'].map((metric, i) => (
                                <div key={i} className="space-y-1 group">
                                    <h3 className="text-3xl sm:text-4xl font-black text-[#1ed796] transition-transform duration-300 inline-block">{metric}</h3>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                                        {i === 0 && "Client Funding Safeguarded"}
                                        {i === 1 && "Jira Sprint Health Rating"}
                                        {i === 2 && "Direct Extension Retention"}
                                        {i === 3 && "Lines of Verified Code"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </ScrollReveal>

                <ScrollReveal>
                    <section className="w-full pt-24 pb-8 bg-[#f8fafc] px-6 md:px-10 overflow-hidden">
                        <div className="w-full max-w-[1240px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200/70 pb-6">
                            <div className="space-y-1">
                                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">Active Deployment Sectors</h2>
                                <p className="text-xs sm:text-sm text-gray-400 font-semibold">Filter active project logs by production environment dynamics.</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {industries.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`px-4 py-2.5 rounded-xl text-[11px] font-black tracking-wider uppercase transition-all duration-300 cursor-pointer active:scale-95 ${activeTab === tab.id
                                            ? 'bg-[#001eff] text-white shadow-md shadow-[#001eff]/10'
                                            : 'bg-white border border-slate-200 text-gray-500 hover:text-slate-950 hover:border-slate-300'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>
                </ScrollReveal>

                <section ref={scrollContainerRef} className="w-full max-w-full pb-24 bg-[#f8fafc] px-6 md:px-10 overflow-hidden block">
                    <div className="w-full max-w-[1240px] mx-auto space-y-8 overflow-hidden">
                        {caseStudies
                            .filter(item => activeTab === 'all' || item.category === activeTab)
                            .map((study, index) => {
                                const xTransform = study.direction === 'left' ? moveLeft : moveRight;

                                return (
                                    <ScrollReveal key={study.id} delay={index * 0.05}>
                                        <motion.div
                                            style={{ x: xTransform }}
                                            onMouseEnter={() => setHoveredLedger(index)}
                                            onMouseLeave={() => setHoveredLedger(null)}
                                            className={`w-full p-8 md:p-12 rounded-3xl bg-white border transition-all duration-500 ease-out will-change-transform relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${hoveredLedger === index
                                                ? 'border-slate-950 shadow-[0_30px_60px_rgba(0,0,0,0.06)]'
                                                : 'border-slate-100'
                                                }`}
                                        >
                                            <div className={`absolute left-0 top-0 bottom-0 w-[4px] bg-[#001eff] transition-transform duration-500 origin-bottom ${hoveredLedger === index ? 'scale-y-100' : 'scale-y-0'}`} />

                                            <div className="lg:col-span-4 space-y-5">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[9px] font-black text-slate-500 bg-slate-100 border border-slate-200/50 px-2.5 py-1 rounded uppercase tracking-wider">{study.scale}</span>
                                                    <span className="text-[9px] font-black text-white bg-slate-950 px-2.5 py-1 rounded uppercase tracking-wider">{study.timeline}</span>
                                                </div>
                                                <h3 className="text-xl sm:text-3xl font-black text-slate-950 tracking-tight">{study.client}</h3>

                                                <div className={`p-4 rounded-2xl border transition-all duration-300 ${hoveredLedger === index ? 'bg-[#1ed796]/5 border-[#1ed796]/20' : 'bg-slate-50/50 border-slate-100'}`}>
                                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Verified Parameter</p>
                                                    <h4 className="text-xl font-black text-slate-950 mt-0.5 tracking-tight">{study.metrics}</h4>
                                                </div>
                                            </div>

                                            {/* Grid Item Right */}
                                            <div className="lg:col-span-8 flex flex-col justify-between h-full space-y-6">
                                                <div className="space-y-3">
                                                    <h4 className={`text-lg sm:text-2xl font-black tracking-tight leading-snug transition-colors duration-300 ${hoveredLedger === index ? 'text-[#001eff]' : 'text-slate-900'}`}>
                                                        "{study.title}"
                                                    </h4>
                                                    <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed max-w-2xl">
                                                        {study.desc}
                                                    </p>
                                                </div>

                                                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {study.tech.map((t, idx) => (
                                                            <span key={idx} className="text-[10px] font-black text-slate-600 bg-slate-50 border border-slate-200/60 px-2.5 py-1 rounded-md">
                                                                {t}
                                                            </span>
                                                        ))}
                                                    </div>
                                                    <div>
                                                        <Link href="/contact">
                                                            <span className="text-xs font-black text-[#001eff] hover:text-[#1ed796] transition-colors inline-flex items-center gap-1 cursor-pointer group/link">
                                                                Deconstruct Architecture
                                                                <ArrowUpRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                                                            </span>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </ScrollReveal>
                                );
                            })}
                    </div>
                </section>

                <section className="w-full py-24 bg-slate-950 text-white px-6 md:px-10 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,30,255,0.08),transparent_55%)] select-none pointer-events-none" />

                    <div className="w-full max-w-[950px] mx-auto space-y-6 relative z-10">
                        <ScrollReveal>
                            <MessageSquare className="w-8 h-8 text-[#1ed796] mx-auto opacity-80 mb-4" />
                            <h2 className="text-xl sm:text-3xl lg:text-[32px] font-black tracking-tight leading-relaxed max-w-4xl mx-auto text-slate-100">
                                "RT didn't waste time onboarding meetings. Their full-stack engineer pushed clean production commits directly to our repo within 48 hours of architecture alignment mapping."
                            </h2>
                        </ScrollReveal>
                    </div>
                </section>

                <ScrollReveal>
                    <section className="w-full py-24 bg-white border-b border-slate-200/50 px-6 md:px-10 overflow-hidden">
                        <div className="w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-5 space-y-4">
                                <span className="text-[11px] font-black text-[#001eff] tracking-wider uppercase block">Data Barrier Guarantees</span>
                                <h2 className="text-3xl font-black text-slate-950 tracking-tight leading-tight">
                                    Strict Isolated Infrastructure Vetting
                                </h2>
                            </div>

                            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="p-6 bg-[#f8fafc] border border-slate-100 rounded-2xl space-y-3 hover:border-slate-200 transition-all duration-300">
                                    <ShieldCheck className="w-8 h-8 text-[#001eff]" />
                                    <h4 className="text-base font-black text-slate-950 tracking-tight">IP Legal Isolation</h4>
                                    <p className="text-xs text-gray-400 font-semibold leading-relaxed">Solid corporate IP delegation assignment rules locked in natively instantly.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </ScrollReveal>

                <ScrollReveal>
                    <section className="w-full py-24 bg-gradient-to-r from-[#001eff] to-[#0417b3] text-white px-6 md:px-10 text-center relative overflow-hidden">
                        <div className="w-full max-w-[700px] mx-auto space-y-6 relative z-10">
                            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.05]">
                                Ready to Clear Your Engineering Debt?
                            </h2>
                            <div className="pt-4">
                                <Link href="/contact">
                                    <button className="bg-[#1ed796] hover:bg-white text-white hover:text-slate-950 font-black text-xs tracking-wider uppercase px-8 py-4 rounded-xl transition-all duration-300 shadow-xl cursor-pointer">
                                        Map Your Custom Roadmap
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </section>
                </ScrollReveal>

            </main>
            <Footer />
        </>
    );
}