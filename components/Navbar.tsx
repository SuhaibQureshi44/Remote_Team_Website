'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    const pathname = usePathname();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 15);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isMounted]);

    useEffect(() => {
        if (!isMounted) return;

        const handleResize = () => {
            if (window.innerWidth >= 768) setIsOpen(false);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isMounted]);

    const getLinkClasses = (path: string) => {
        const isActive = pathname === path;
        return `px-3 py-1.5 rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-white/10 hover:[text-shadow:0_0_12px_rgba(255,255,255,0.9)] 
        ${isActive ? 'text-white font-black bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.15)] underline decoration-[#1ed796] underline-offset-8' : 'text-white/80 hover:text-white'}`;
    };

    if (!isMounted) {
        return (
            <header className="w-full text-white sticky top-0 z-50 h-16 flex items-center bg-[#1ed796]/75 backdrop-blur-md border-b border-white/10">
                <div className="w-full px-6 md:px-10 flex justify-between items-center">
                    <div className="w-[140px] h-[35px] relative" />
                </div>
            </header>
        );
    }

    return (
        <>
            <header
                className={`w-full text-white sticky top-0 z-50 transition-all duration-500 shadow-sm h-16 flex items-center border-b border-white/10 backdrop-blur-md ${isScrolled ? 'bg-[#001eff]/75 shadow-[0_4px_30px_rgba(0,30,255,0.1)]' : 'bg-[#1ed796]/75 shadow-[0_4px_30px_rgba(30,215,150,0.1)]'
                    }`}
            >
                <div className="w-full px-6 md:px-10 flex justify-between items-center relative z-50">
                    <Link href="/" className="flex items-center select-none" onClick={() => setIsOpen(false)}>
                        <Image
                            src="/logo-header.png"
                            alt="Remote Teams Logo"
                            width={140}
                            height={35}
                            className="w-auto h-7 sm:h-8 object-contain drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]"
                            priority
                        />
                    </Link>

                    <div className="hidden md:flex items-center gap-2 font-bold text-sm tracking-wide">
                        <nav className="flex items-center gap-1">
                            <Link href="/services" className={getLinkClasses('/services')}>Services</Link>
                            <Link href="/why-rt" className={getLinkClasses('/why-rt')}>Why RT</Link>
                            <Link href="/clients" className={getLinkClasses('/clients')}>Clients</Link>
                        </nav>

                        <div className="mx-4 h-6 w-[1px] bg-white/20" />

                        <Link href="/contact">
                            <button
                                suppressHydrationWarning={true}
                                className="border-2 border-white/80 px-5 py-1.5 rounded-lg font-extrabold text-xs tracking-wider uppercase bg-white/5 text-white backdrop-blur-sm hover:bg-white hover:text-[#001eff] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all active:scale-95 cursor-pointer"
                            >
                                CONTACT US
                            </button>
                        </Link>

                        <div className="flex items-center gap-4 border-l-2 border-white/15 pl-5 text-white">
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform hover:text-[#1ed796]">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform hover:text-[#1ed796]">
                                <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                            </a>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden w-10 h-10 flex items-center justify-center relative rounded-md hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
                        aria-label="Toggle Menu"
                    >
                        <div className="w-6 h-6 relative flex items-center justify-center">
                            <svg className={`w-6 h-6 absolute transition-all duration-300 ease-in-out transform ${isOpen ? 'rotate-180 opacity-0 scale-75' : 'rotate-0 opacity-100 scale-100'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                            <svg className={`w-6 h-6 absolute transition-all duration-300 ease-in-out transform ${isOpen ? 'rotate-0 opacity-100 scale-100' : '-rotate-180 opacity-0 scale-75'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                        </div>
                    </button>
                </div>
            </header>

            <div className={`fixed top-16 left-0 w-full border-b border-white/10 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden z-40 ${isOpen ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none invisible'} ${isScrolled ? 'bg-[#001eff]/75 shadow-[0_12px_40px_rgba(0,30,255,0.15)]' : 'bg-[#1ed796]/75 shadow-[0_12px_40px_rgba(30,215,150,0.15)]'}`}>
                <nav className="flex flex-col items-center justify-start pt-6 pb-8 space-y-4 px-6 relative z-50">
                    <Link href="/services" onClick={() => setIsOpen(false)} className={`text-white font-black text-lg tracking-wide ${pathname === '/services' ? 'bg-white/20 px-4 py-2 rounded-lg' : 'opacity-80 hover:opacity-100'}`}>Services</Link>
                    <Link href="/why-rt" onClick={() => setIsOpen(false)} className={`text-white font-black text-lg tracking-wide ${pathname === '/why-rt' ? 'bg-white/20 px-4 py-2 rounded-lg' : 'opacity-80 hover:opacity-100'}`}>Why RT</Link>
                    <Link href="/clients" onClick={() => setIsOpen(false)} className={`text-white font-black text-lg tracking-wide ${pathname === '/clients' ? 'bg-white/20 px-4 py-2 rounded-lg' : 'opacity-80 hover:opacity-100'}`}>Clients</Link>

                    <div className="w-full max-w-xs h-[1px] bg-white/15 my-1" />

                    <Link href="/contact" onClick={() => setIsOpen(false)} className="w-full max-w-xs">
                        <button className="w-full border-2 border-white/80 py-2.5 rounded-xl font-black text-xs tracking-wider uppercase bg-white/5 text-white backdrop-blur-sm hover:bg-white hover:text-black transition-all active:scale-[0.98] cursor-pointer">
                            CONTACT US
                        </button>
                    </Link>
                </nav>
            </div>
        </>
    );
}