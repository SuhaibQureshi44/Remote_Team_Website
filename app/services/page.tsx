'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Users, Target, Briefcase, ArrowUpRight, CheckCircle2,
    Layers, Zap, HelpCircle, Plus, Minus, ShieldCheck,
    Sparkles, ArrowRight, ChevronRight, Activity, UserPlus
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ScrollReveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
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

export default function ServicesHubPage() {
    const [activeTab, setActiveTab] = useState<number>(0);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const tabCapabilities = [
        {
            title: "Staff Augmentation",
            badge: "Team Scaling",
            heading: "Inject Elite Developers Seamlessly Into Your Sprints",
            desc: "Bypass recruitment overhead. Get vetted engineers who report to you daily while we handle international compliance, payroll shields, and legal protocols.",
            bullets: ["100% integration into your Slack/Jira", "RT handles legal & HR liability", "Scale up or down with a 30-day notice"],
            link: "/services/staff-augmentation"
        },
        {
            title: "Outsourcing",
            badge: "Project Delivery",
            heading: "Buy Production-Grade Results, Not Management Hours",
            desc: "Hand over the technical scope or asset design brief. Our internal engineering pods drive the execution autonomously until delivery gates are cleared.",
            bullets: ["Fixed-scope milestone structures", "Zero tracking or micro-management required", "Complete source-code & ownership transfer"],
            link: "/services/outsourcing"
        },
        {
            title: "Back Office Support",
            badge: "Operational Shield",
            heading: "Plug-and-Play Administration Engineered For Zero Errors",
            desc: "Offload the complex details of bookkeeping, ledger tracking, and multi-tier contractor payroll distributions to our automated admin engine.",
            bullets: ["Secure corporate US banking routes", "Real-time expense ledger audits", "100% legal risk isolation"],
            link: "/services/back-office-support"
        },
        {
            title: "Recruiting Solutions",
            badge: "Talent Acquisition",
            heading: "Build Your Permanent Core Team With Top 1% Specialists",
            desc: "Identify long-term leadership and senior tech assets without getting bogged down by raw resumes. We extract direct-hire matches that fit your cultural DNA perfectly.",
            bullets: ["Custom screening & role alignment testing", "Direct executive placement pipelines", "Structured guarantee retention periods"],
            link: "/services/recruiting"
        }
    ];

    const mainServices = [
        {
            title: "Staff Augmentation",
            tagline: "Dedicated Resource Scaling",
            desc: "Perfect for businesses with existing tech leadership needing immediate firepower. Retain full product management while offloading compliance safety completely to RT.",
            border: "hover:border-[#001eff]",
            icon: <Users className="w-6 h-6 text-[#001eff]" />,
            link: "/services/staff-augmentation"
        },
        {
            title: "Outsourcing Models",
            tagline: "Turnkey Managed Deliverables",
            desc: "Got a standalone app, web solution, or graphic branding pipeline? Hand over the scope requirements. We build, verify, and ship the exact results you demand.",
            border: "hover:border-[#1ed796]",
            icon: <Target className="w-6 h-6 text-[#1ed796]" />,
            link: "/services/outsourcing"
        },
        {
            title: "Back Office Support",
            tagline: "Plug-and-Play Admin Infrastructure",
            desc: "Clean up your operational workflows. From multi-currency payroll distribution setups to ongoing technical bookkeeping, we run the operational engine smoothly.",
            border: "hover:border-[#1ed796]",
            icon: <Briefcase className="w-6 h-6 text-[#1ed796]" />,
            link: "/services/back-office-support"
        },
        {
            title: "Recruiting Solutions",
            tagline: "Permanent Talent Acquisition",
            desc: "Build your permanent core. We source, vet, and place top-tier direct hire executives and elite technical specialists directly into your company’s long-term structure.",
            border: "hover:border-[#001eff]",
            icon: <UserPlus className="w-6 h-6 text-[#001eff]" />,
            link: "/services/recruiting"
        }
    ];

    const comparisonMetrics = [
        { parameter: "Management Overhead", augmentation: "Your Tech Leads Manage", outsourcing: "100% RT Autonomous Management", backoffice: "RT Runs Processing Engine" },
        { parameter: "Billing Framework", augmentation: "Consolidated Monthly Retainer", outsourcing: "Flat Milestone Invoices", backoffice: "Fixed Task Retainers" },
        { parameter: "Asset & IP Ownership", augmentation: "Immediate Native Access", outsourcing: "Transferred Upon Sign-Off", backoffice: "Strict Privacy Isolation" },
        { parameter: "Resource Agility", augmentation: "High Dynamic Swapping", outsourcing: "Scope Bounds Tracking", backoffice: "Consistent Task Automation" }
    ];

    const faqData = [
        { q: "Can we combine Staff Augmentation with Outsourcing milestones?", a: "Absolutely. Many partners use Staff Augmentation to scale up core development sprints while outsourcing separate exploratory standalone products entirely to our internal studio pods." },
        { q: "How secure is the operational separation inside the Back Office model?", a: "We utilize isolated cryptographic directories and secure US banking pipelines. Your books, compensation databases, and regulatory records never cross paths with any development infrastructure." },
        { q: "What is the turnaround time to source a specific technical candidate?", a: "Under our Staff Augmentation structure, we typically map and match custom candidate technical alignment rosters within 7 to 14 business days from scope mapping." },
        { q: "Do you offer post-handover warranty structures for outsourced builds?", a: "Yes. Every customized outsourcing contract incorporates an automated technical maintenance and operational warranty loop to handle any unforeseen production bugs." }
    ];

    return (
        <>
            <Navbar />
            <main className="w-full bg-[#f8fafc] text-[#1e293b] overflow-x-hidden antialiased">

                <section className="w-full min-h-[75vh] flex items-center justify-center bg-gradient-to-tr from-slate-50 via-white to-slate-50 px-6 md:px-10 border-b border-slate-100 relative pt-24">
                    <div className="absolute top-12 left-12 w-72 h-72 bg-[#001eff]/5 rounded-full blur-3xl select-none pointer-events-none" />
                    <div className="absolute bottom-12 right-12 w-72 h-72 bg-[#1ed796]/5 rounded-full blur-3xl select-none pointer-events-none" />

                    <div className="w-full max-w-[1240px] mx-auto text-center space-y-6 relative z-10">
                        <ScrollReveal>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/5 text-slate-800 text-xs font-bold tracking-wide uppercase">
                                <Sparkles className="w-3.5 h-3.5 text-[#001eff]" /> Comprehensive Capability Matrix
                            </span>
                        </ScrollReveal>

                        <ScrollReveal delay={0.1}>
                            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-black tracking-tight leading-[1.02] max-w-5xl mx-auto text-slate-950">
                                Engineered for Speed. Tailored for Scales. Explore Our <span className="text-[#001eff]">Service Vectors</span>
                            </h1>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <p className="text-gray-500 text-base sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                                From dedicated engineer integration to turnkey project deployment and autonomous back-office pipelines, we isolate administrative friction completely.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.3}>
                            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link href="/contact" className="w-full sm:w-auto">
                                    <button className="w-full sm:w-auto bg-slate-950 hover:bg-[#001eff] text-white font-bold text-sm px-8 py-4 rounded-xl shadow-lg transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer">
                                        Initiate Consultation Matrix <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </Link>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                <section className="w-full py-12 bg-white px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <ScrollReveal delay={0.0}>
                            <div className="space-y-1">
                                <h3 className="text-3xl sm:text-4xl font-black text-slate-950">100%</h3>
                                <p className="text-xs sm:text-sm text-gray-400 font-bold uppercase tracking-wider">IP & Source Protection</p>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.1}>
                            <div className="space-y-1 md:border-l md:border-slate-100">
                                <h3 className="text-3xl sm:text-4xl font-black text-[#001eff]">7-14 Days</h3>
                                <p className="text-xs sm:text-sm text-gray-400 font-bold uppercase tracking-wider">Talent Mapping Pipeline</p>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <div className="space-y-1 md:border-l md:border-slate-100">
                                <h3 className="text-3xl sm:text-4xl font-black text-[#1ed796]">Zero</h3>
                                <p className="text-xs sm:text-sm text-gray-400 font-bold uppercase tracking-wider">Legal Compliance Burden</p>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.3}>
                            <div className="space-y-1 md:border-l md:border-slate-100">
                                <h3 className="text-3xl sm:text-4xl font-black text-slate-950">Flat-Rate</h3>
                                <p className="text-xs sm:text-sm text-gray-400 font-bold uppercase tracking-wider">Milestone Accounting</p>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                <section className="w-full py-20 bg-[#f8fafc] px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1140px] mx-auto space-y-12">
                        <ScrollReveal>
                            <div className="text-center max-w-xl mx-auto space-y-2">
                                <h2 className="text-3xl font-black tracking-tight text-slate-950">Deep Capability Deep-Dive</h2>
                                <p className="text-sm text-gray-500 font-medium">Click through the structural layers to see how our operational engines adapt instantly to match your operational speed.</p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={0.1}>
                            <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-slate-200/60 max-w-4xl mx-auto rounded-xl">
                                {tabCapabilities.map((tab, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveTab(idx)}
                                        className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-black transition-all duration-300 cursor-pointer ${activeTab === idx
                                            ? 'bg-white text-[#001eff] shadow-sm'
                                            : 'text-gray-500 hover:text-slate-900'
                                            }`}
                                    >
                                        {tab.title}
                                    </button>
                                ))}
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center min-h-[320px]">
                                <div className="md:col-span-7 space-y-4">
                                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#001eff]/5 text-[#001eff] text-[10px] font-black uppercase tracking-wider">
                                        {tabCapabilities[activeTab].badge}
                                    </span>
                                    <h3 className="text-2xl font-black text-slate-950 tracking-tight leading-tight">
                                        {tabCapabilities[activeTab].heading}
                                    </h3>
                                    <p className="text-sm text-gray-500 font-medium leading-relaxed">
                                        {tabCapabilities[activeTab].desc}
                                    </p>
                                    <div className="pt-2">
                                        <Link href={tabCapabilities[activeTab].link}>
                                            <span className="text-xs font-black text-[#001eff] hover:text-[#1ed796] transition-colors flex items-center gap-1 group cursor-pointer">
                                                Explore Complete Architecture Framework <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="md:col-span-5 bg-[#f8fafc] p-6 rounded-2xl border border-slate-50 space-y-3">
                                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Execution Parameters</h4>
                                    <ul className="space-y-2.5">
                                        {tabCapabilities[activeTab].bullets.map((bullet, bIdx) => (
                                            <li key={bIdx} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                                                <CheckCircle2 className="w-4 h-4 text-[#1ed796] flex-shrink-0 mt-0.5" />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                <section className="w-full py-24 bg-white px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto space-y-16">
                        <ScrollReveal>
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                                <div className="max-w-xl space-y-2">
                                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
                                        Four Specialized Verticals. One Accountability Guard.
                                    </h2>
                                    <p className="text-sm sm:text-base text-gray-500 font-medium">
                                        Bypass the chaos of freelancer marketplaces. RT operates as your unified, secure enterprise infrastructure provider.
                                    </p>
                                </div>
                                <div className="flex-shrink-0">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-gray-400 uppercase tracking-wider">
                                        <Activity className="w-4 h-4 text-[#1ed796]" /> Systems Operating Normally
                                    </span>
                                </div>
                            </div>
                        </ScrollReveal>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {mainServices.map((service, index) => (
                                <ScrollReveal key={index} delay={index * 0.1}>
                                    <div
                                        className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-b-8 shadow-sm transition-all duration-300 flex flex-col justify-between space-y-8 group relative overflow-hidden transform hover:scale-[1.01] h-full"
                                        style={{ borderBottomColor: service.border.includes('[#') ? service.border.split('[')[1].split(']')[0] : undefined }}
                                    >
                                        <div className="space-y-4">
                                            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center group-hover:bg-slate-950/5 transition-colors">
                                                {service.icon}
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-[11px] font-black uppercase tracking-wider text-gray-400">
                                                    {service.tagline}
                                                </p>
                                                <h3 className="text-2xl font-black tracking-tight text-slate-950">{service.title}</h3>
                                            </div>
                                            <p className="text-xs sm:text-sm font-medium leading-relaxed text-gray-500">
                                                {service.desc}
                                            </p>
                                        </div>

                                        <Link href={service.link} className="block pt-4 border-t border-slate-100/60">
                                            <div className="flex items-center justify-between cursor-pointer">
                                                <span className="text-xs font-black tracking-wider uppercase flex items-center gap-1 text-slate-950 group-hover:text-[#001eff] transition-colors">
                                                    Initialize Flow <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                                </span>
                                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-slate-950 group-hover:text-white transition-all duration-300">
                                                    <ArrowUpRight className="w-4 h-4 transform group-hover:rotate-45 transition-transform" />
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="w-full py-20 bg-[#f8fafc] px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1240px] mx-auto space-y-12">
                        <ScrollReveal>
                            <div className="text-center max-w-xl mx-auto space-y-1">
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">The Model Fit Comparison Matrix</h2>
                                <p className="text-xs sm:text-sm text-gray-400 font-semibold uppercase tracking-wider">Aligning execution types against strategic needs</p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={0.15}>
                            <div className="w-full overflow-x-auto border border-slate-100 rounded-2xl shadow-sm bg-white">
                                <table className="w-full min-w-[800px] text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-900 text-white text-xs font-black uppercase tracking-wider">
                                            <th className="p-5">Strategic Metrics</th>
                                            <th className="p-5 border-l border-slate-800">Staff Augmentation</th>
                                            <th className="p-5 border-l border-slate-800">Project Outsourcing</th>
                                            <th className="p-5 border-l border-slate-800">Back Office Solutions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-xs font-medium text-gray-600 divide-y divide-slate-100">
                                        {comparisonMetrics.map((row, rIdx) => (
                                            <tr key={rIdx} className="hover:bg-slate-50/60 transition-colors">
                                                <td className="p-5 font-black text-slate-950">{row.parameter}</td>
                                                <td className="p-5 border-l border-slate-100 font-semibold">{row.augmentation}</td>
                                                <td className="p-5 border-l border-slate-100 font-semibold text-[#001eff]">{row.outsourcing}</td>
                                                <td className="p-5 border-l border-slate-100 font-semibold">{row.backoffice}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                <section className="w-full py-20 bg-white px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <ScrollReveal>
                                <div className="space-y-2">
                                    <span className="px-2.5 py-0.5 rounded-full bg-[#1ed796]/10 text-[#1ed796] text-[10px] font-black uppercase tracking-wider">
                                        Corporate Protections
                                    </span>
                                    <h2 className="text-3xl font-black tracking-tight text-slate-950 leading-tight">
                                        Complete Legal Defenses Encoded Into Every Agreement
                                    </h2>
                                </div>
                            </ScrollReveal>

                            <ScrollReveal delay={0.1}>
                                <p className="text-gray-500 text-sm font-medium leading-relaxed">
                                    We operate strictly inside institutional bounds. Whichever service vector you execute, your trade workflows and data architecture layers remain fully protected under corporate US frameworks.
                                </p>
                            </ScrollReveal>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <ScrollReveal delay={0.15}>
                                    <div className="flex items-start gap-3 p-4 bg-[#f8fafc] rounded-xl border border-slate-50 h-full">
                                        <ShieldCheck className="w-5 h-5 text-[#001eff] flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-black text-sm text-slate-950">NDA Protected</h4>
                                            <p className="text-[11px] text-gray-400 font-medium">Strict institutional data barriers.</p>
                                        </div>
                                    </div>
                                </ScrollReveal>
                                <ScrollReveal delay={0.2}>
                                    <div className="flex items-start gap-3 p-4 bg-[#f8fafc] rounded-xl border border-slate-50 h-full">
                                        <Layers className="w-5 h-5 text-[#1ed796] flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-black text-sm text-slate-950">Immediate IP Transfer</h4>
                                            <p className="text-[11px] text-gray-400 font-medium">100% legal code ownership rights.</p>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            </div>
                        </div>

                        <ScrollReveal delay={0.25}>
                            <div className="bg-[#f8fafc] p-8 rounded-3xl border border-slate-100 relative overflow-hidden min-h-[300px] flex flex-col justify-center space-y-4">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#001eff]/5 rounded-bl-full" />
                                <div className="space-y-1 relative z-10">
                                    <h3 className="text-lg font-black text-slate-950">Ready to Map an Allocation Roadmap?</h3>
                                    <p className="text-xs text-gray-500 font-medium max-w-sm leading-relaxed">
                                        Book an engineering mapping layout cycle with our principal solution structuralists to isolate custom team parameters.
                                    </p>
                                </div>
                                <div className="pt-2 relative z-10">
                                    <Link href="/contact">
                                        <button className="bg-slate-950 hover:bg-[#1ed796] text-white text-xs font-black tracking-wider uppercase px-6 py-3.5 rounded-xl transition-all duration-300 cursor-pointer">
                                            Establish Framework
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

                <section className="w-full py-20 bg-[#f8fafc] px-6 md:px-10 border-b border-slate-100">
                    <div className="w-full max-w-[1140px] mx-auto space-y-12">
                        <ScrollReveal>
                            <div className="text-center space-y-1">
                                <HelpCircle className="w-7 h-7 text-[#1ed796] mx-auto mb-1" />
                                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">Capabilities FAQ</h3>
                                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Service operations mechanics simplified</p>
                            </div>
                        </ScrollReveal>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                            {faqData.map((item, idx) => {
                                const isCurrentOpen = openFaq === idx;
                                return (
                                    <ScrollReveal key={idx} delay={idx * 0.05}>
                                        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300">
                                            <button
                                                onClick={() => toggleFaq(idx)}
                                                className="w-full p-5 flex items-center justify-between gap-4 text-left font-black text-sm sm:text-base text-slate-950 select-none cursor-pointer"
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
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className="w-full py-20 bg-[#001eff] text-white px-6 md:px-10 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#1ed796] opacity-10 rounded-full blur-3xl transform translate-x-20 -translate-y-10 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full blur-2xl transform -translate-x-20 translate-y-10 pointer-events-none" />

                    <div className="w-full max-w-[650px] mx-auto space-y-6 relative z-10">
                        <ScrollReveal>
                            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                                Accelerate Engineering Velocity Today
                            </h2>
                        </ScrollReveal>

                        <ScrollReveal delay={0.1}>
                            <p className="text-white/80 text-sm sm:text-base font-medium max-w-lg mx-auto leading-relaxed">
                                Connect directly with our master allocation team to deploy the ideal operational structure for your business pipelines.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <div className="pt-2">
                                <Link href="/contact">
                                    <button className="bg-[#1ed796] hover:bg-white text-white hover:text-[#1ed796] font-black text-xs tracking-wider uppercase px-8 py-4 rounded-xl transition-all duration-300 shadow-md active:scale-95 cursor-pointer">
                                        Initiate Deployment Strategy
                                    </button>
                                </Link>
                            </div>
                        </ScrollReveal>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}