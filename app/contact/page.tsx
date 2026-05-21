'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Mail, Phone, MapPin, Clock, MessageSquare, ShieldCheck,
    Send, Sparkles, HelpCircle, ArrowUpRight, ChevronRight,
    Cpu, Globe2, CheckCircle2
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const { scrollY } = useScroll();

    const heroTextY = useTransform(scrollY, [0, 500], [0, 80]);
    const formCardY = useTransform(scrollY, [0, 1000], [0, -60]);
    const channelsY1 = useTransform(scrollY, [200, 1200], [40, -20]);
    const channelsY2 = useTransform(scrollY, [200, 1200], [10, -50]);
    const channelsY3 = useTransform(scrollY, [200, 1200], [60, -10]);
    const faqSectionY = useTransform(scrollY, [400, 1600], [30, -30]);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        sprintNeed: 'immediate',
        message: ''
    });

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const options = [
        { value: 'immediate', label: 'Immediate Sprint (Within 7-14 Days)' },
        { value: 'quarterly', label: 'Quarterly Backlog Mapping' },
        { value: 'consultancy', label: 'Pre-Funding Code Audit Only' }
    ];

    const currentLabel = options.find(opt => opt.value === formData.sprintNeed)?.label || options[0].label;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormSubmitted(true);
        setTimeout(() => setFormSubmitted(false), 5000);
    };

    const supportChannels = [
        {
            title: "Enterprise Allocation",
            desc: "For rapid resource deployment, contract loops, and master capacity architecture.",
            contact: "allocation@rt-frameworks.com",
            icon: <Cpu className="w-5 h-5 text-[#001eff]" />,
            transformValue: channelsY1
        },
        {
            title: "Global Operations Hub",
            desc: "For legal infrastructure shielding protocols, cross-border invoicing, and compliance data logs.",
            contact: "ops@rt-frameworks.com",
            icon: <Globe2 className="w-5 h-5 text-[#1ed796]" />,
            transformValue: channelsY2
        },
        {
            title: "Technical Support Node",
            desc: "Direct escalation channels for repository configurations, Slack onboarding hooks, and active sprint debugging.",
            contact: "node-support@rt-frameworks.com",
            icon: <MessageSquare className="w-5 h-5 text-slate-950" />,
            transformValue: channelsY3
        }
    ];

    const faqs = [
        {
            q: "How fast can an aligned engineer merge code?",
            a: "Typically within 48 hours of onboarding alignment mapping sign-off. Our internal sandboxes clear administrative overhead beforehand."
        },
        {
            q: "Under what corporate legal code do you operate?",
            a: "We operate strictly under enterprise-grade US parameters, isolating cross-border compliance liabilities natively and completely."
        }
    ];

    return (
        <>
            <Navbar />
            <main className="w-full bg-[#f8fafc] text-[#1e293b] overflow-x-hidden antialiased">
                <section className="w-full min-h-[60vh] flex items-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-6 md:px-10 py-20 relative text-white">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,30,255,0.14),transparent_50%)] select-none pointer-events-none" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(30,215,150,0.06),transparent_40%)] select-none pointer-events-none" />
                    <motion.div style={{ y: heroTextY }} className="w-full max-w-[1240px] mx-auto space-y-6 text-center relative z-10">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#1ed796] text-[10px] font-black tracking-widest uppercase">
                            <Sparkles className="w-3 h-3" /> Communication Protocols
                        </span>
                        <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-black tracking-tight leading-[1.02]">
                            Initiature Structural <br />
                            <span className="bg-gradient-to-r from-[#001eff] to-[#1ed796] bg-clip-text text-transparent">Alignment Sprints</span>
                        </h1>
                        <p className="text-slate-400 text-sm sm:text-base font-medium max-w-xl mx-auto leading-relaxed">
                            Connect with our master resource optimization division to eliminate engineering debt, bridge logic structures, and scale pipelines seamlessly.
                        </p>
                    </motion.div>
                </section>

                <section className="w-full py-8 bg-white border-b border-slate-200/60 px-6 md:px-10 shadow-sm relative z-20 -mt-8 max-w-[1140px] mx-auto rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-6 items-center text-center sm:text-left">
                    <div className="flex items-center gap-3 justify-center sm:justify-start">
                        <Clock className="w-5 h-5 text-[#001eff] animate-spin [animation-duration:10s]" />
                        <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Average Onboarding Speed</p>
                            <h4 className="text-sm font-black text-slate-950">Under 14 Calendar Days</h4>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 justify-center sm:justify-start border-y sm:border-y-0 sm:border-x border-slate-100 py-4 sm:py-0 sm:px-6">
                        <ShieldCheck className="w-5 h-5 text-[#1ed796]" />
                        <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Data Segregation Layer</p>
                            <h4 className="text-sm font-black text-slate-950">Isolated Corporate NDA</h4>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 justify-center sm:justify-start">
                        <MessageSquare className="w-5 h-5 text-slate-900" />
                        <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Initial Architecture Audit</p>
                            <h4 className="text-sm font-black text-slate-950">100% Complementary</h4>
                        </div>
                    </div>
                </section>

                <section className="w-full min-h-screen py-12 lg:py-0 bg-[#f8fafc] px-4 sm:px-6 md:px-10 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute top-[-10%] left-[-5%] w-[450px] h-[450px] bg-[#001eff]/[0.02] rounded-full blur-[100px] select-none pointer-events-none" />
                    <div className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] bg-[#1ed796]/[0.02] rounded-full blur-[100px] select-none pointer-events-none" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(circle_600px_at_center,#000_60%,transparent_100%)] opacity-[0.4] select-none pointer-events-none" />

                    <div className="w-full max-w-[1200px] mx-auto relative z-10">
                        <motion.div style={{ y: formCardY }} className="relative w-full rounded-[24px] p-[1px] overflow-hidden shadow-[-20px_20px_60px_-15px_rgba(30,215,150,0.06),20px_-20px_60px_-15px_rgba(0,30,255,0.05)]">
                            <div className="absolute inset-[-1000%] animate-[spin_8s_linear_infinite] bg-[conic-gradient(from_0deg,#001eff_0%,#1ed796_25%,transparent_40%,transparent_60%,#001eff_70%,#1ed796_85%,transparent_100%)]" />
                            <div className="relative w-full bg-white/95 backdrop-blur-xl p-6 sm:p-8 lg:p-10 rounded-[23px] overflow-hidden group/form">
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                                    <div className="lg:col-span-4 space-y-3 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-8">
                                        <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight">Onboarding Request <span className="bg-gradient-to-r from-[#001eff] to-[#1ed796] bg-clip-text text-transparent">Dispatch</span></h2>
                                    </div>

                                    <div className="lg:col-span-8">
                                        {formSubmitted ? (
                                            <div className="p-8 rounded-xl bg-[#1ed796]/5 border border-[#1ed796]/20 text-center space-y-3">
                                                <CheckCircle2 className="w-12 h-12 text-[#1ed796] mx-auto animate-bounce" />
                                                <h4 className="text-lg font-black text-slate-950">Protocol Transmitted</h4>
                                            </div>
                                        ) : (
                                            <form onSubmit={handleSubmit} className="space-y-4">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div className="space-y-1.5">
                                                        <label className="text-[9px] text-slate-400 font-black uppercase tracking-wider block pl-0.5">Full Identity Name</label>
                                                        <input
                                                            type="text" required name="name" value={formData.name} onChange={handleInputChange}
                                                            placeholder="e.g. Alexander Vance"
                                                            className="w-full p-3.5 bg-[#f8fafc] border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#001eff] focus:ring-4 focus:ring-[#1ed796]/20 bg-white shadow-[0_0_15px_rgba(0,30,255,0.03)] text-slate-950 transition-all duration-300"
                                                        />
                                                    </div>
                                                    <div className="space-y-1.5">
                                                        <label className="text-[9px] text-slate-400 font-black uppercase tracking-wider block pl-0.5">Corporate Node Email</label>
                                                        <input
                                                            type="email" required name="email" value={formData.email} onChange={handleInputChange}
                                                            placeholder="e.g. vance@enterprise.com"
                                                            className="w-full p-3.5 bg-[#f8fafc] border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#001eff] focus:ring-4 focus:ring-[#1ed796]/20 bg-white shadow-[0_0_15px_rgba(0,30,255,0.03)] text-slate-950 transition-all duration-300"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div className="space-y-1.5">
                                                        <label className="text-[9px] text-slate-400 font-black uppercase tracking-wider block pl-0.5">Organization Authority</label>
                                                        <input
                                                            type="text" name="company" value={formData.company} onChange={handleInputChange}
                                                            placeholder="e.g. Alpha Tech Group"
                                                            className="w-full p-3.5 bg-[#f8fafc] border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#001eff] focus:ring-4 focus:ring-[#1ed796]/20 bg-white shadow-[0_0_15px_rgba(0,30,255,0.03)] text-slate-950 transition-all duration-300"
                                                        />
                                                    </div>
                                                    <div className="space-y-1.5" ref={dropdownRef}>
                                                        <label className="text-[9px] text-slate-400 font-black uppercase tracking-wider block pl-0.5">Deployment Velocity</label>
                                                        <div className="relative">
                                                            <div
                                                                onClick={() => setIsOpen(!isOpen)}
                                                                className={`w-full p-3.5 bg-[#f8fafc] border rounded-xl text-xs font-black uppercase tracking-wider text-slate-800 transition-all duration-200 cursor-pointer flex items-center justify-between select-none ${isOpen
                                                                    ? 'border-[#001eff] ring-4 ring-[#1ed796]/20 bg-white'
                                                                    : 'border-slate-300 hover:border-slate-400'
                                                                    }`}
                                                            >
                                                                <span>{currentLabel}</span>
                                                                <span className={`text-[8px] text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#001eff]' : 'rotate-0'}`}>▼</span>
                                                            </div>
                                                            <div className={`absolute z-30 w-full mt-1 bg-white border border-slate-100 rounded-xl shadow-lg transition-all duration-200 ease-out origin-top overflow-hidden ${isOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-95 pointer-events-none'}`}>
                                                                {options.map((option) => (
                                                                    <div key={option.value} onClick={() => { handleInputChange({ target: { name: 'sprintNeed', value: option.value } } as any); setIsOpen(false); }} className={`w-full px-3 py-2.5 text-xs font-bold uppercase cursor-pointer ${formData.sprintNeed === option.value ? 'bg-[#001eff]/5 text-[#001eff]' : 'text-slate-600'}`}>{option.label}</div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-1.5">
                                                    <label className="text-[9px] text-slate-400 font-black uppercase tracking-wider block pl-0.5">Technical Constraint Summary</label>
                                                    <textarea
                                                        rows={2} required name="message" value={formData.message} onChange={handleInputChange}
                                                        placeholder="Detail active codebase parameters..."
                                                        className="w-full p-3.5 bg-[#f8fafc] border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#001eff] focus:ring-4 focus:ring-[#1ed796]/20 bg-white shadow-[0_0_15px_rgba(0,30,255,0.03)] text-slate-950 transition-all duration-300 resize-none"
                                                    />
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="w-full bg-slate-950 hover:bg-[#001eff] text-white font-black text-xs tracking-wider uppercase py-3.5 rounded-xl transition-all duration-300 cursor-pointer active:scale-[0.99] flex items-center justify-center gap-2"
                                                >
                                                    Dispatch Secure Message <Send className="w-3.5 h-3.5" />
                                                </button>
                                            </form>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="w-full py-24 bg-white border-b border-slate-100 px-6 md:px-10">
                    <div className="w-full max-w-[1240px] mx-auto space-y-16">
                        <div className="text-center max-w-xl mx-auto space-y-1">
                            <h2 className="text-3xl font-black text-slate-950 tracking-tight">Targeted Allocation Channels</h2>
                            <p className="text-xs text-gray-500 font-semibold">Route queries to appropriate nodes to minimize transactional delay.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {supportChannels.map((item, index) => (
                                <motion.div
                                    key={index}
                                    style={{ y: item.transformValue }}
                                    className="p-6 rounded-2xl border border-slate-100 bg-[#f8fafc] transition-all duration-300 hover:shadow-lg hover:border-slate-200"
                                >
                                    <div className="space-y-4">
                                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center">
                                            {item.icon}
                                        </div>
                                        <h3 className="text-lg font-black text-slate-950 tracking-tight">{item.title}</h3>
                                        <p className="text-xs text-gray-500 font-semibold leading-relaxed">{item.desc}</p>
                                    </div>
                                    <div className="pt-4 mt-4 border-t border-slate-100">
                                        <span className="text-[11px] font-mono font-black text-[#001eff]">{item.contact}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <motion.section style={{ y: faqSectionY }} className="w-full py-24 bg-[#f8fafc] px-6 md:px-10">
                    <div className="w-full max-w-[1000px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-4 space-y-2">
                            <span className="text-[10px] font-black text-[#001eff] tracking-widest uppercase">Instant Clarity</span>
                            <h2 className="text-2xl font-black text-slate-950">Pre-Dispatch Realities</h2>
                        </div>
                        <div className="lg:col-span-8 space-y-6">
                            {faqs.map((faq, idx) => (
                                <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                                    <h4 className="text-sm font-black text-slate-950 mb-2 flex items-center gap-2">
                                        <HelpCircle className="w-4 h-4 text-[#1ed796]" /> {faq.q}
                                    </h4>
                                    <p className="text-xs text-gray-500 font-medium pl-6">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.section>

                <section className="relative w-full py-24 bg-[#001eff] overflow-hidden px-6 text-center">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1ed796]/10 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

                    <div className="relative z-10 max-w-[800px] mx-auto space-y-8">
                        <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.1]">
                            Bypass the Inefficiencies. <br />
                            <span className="text-[#1ed796]">Deploy Top Firepower.</span>
                        </h2>

                        <p className="text-blue-100 text-base sm:text-lg max-w-xl mx-auto font-medium leading-relaxed opacity-90">
                            Stop navigating legacy architecture. Let's map your custom roadmap to high-velocity production commits immediately.
                        </p>

                        <button className="group inline-flex items-center gap-2 bg-white hover:bg-[#1ed796] text-[#001eff] hover:text-white font-black text-xs sm:text-sm uppercase px-8 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-blue-900/20 active:scale-95 cursor-pointer">
                            Map Your Custom Roadmap
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </button>
                    </div>
                </section>
            </main >
            <Footer />
        </>
    );
}