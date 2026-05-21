'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="w-full bg-[#1ed796] py-10 px-6 md:px-10 overflow-hidden">
            <div className="w-full max-w-[1440px] mx-auto">

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8">

                    <div className="md:col-span-5 flex flex-col justify-start">
                        <div className="flex items-center select-none">
                            <Image
                                src="/logo-header.png"
                                alt="Remote Teams Logo"
                                width={180}
                                height={50}
                                className="w-auto h-10 md:h-12 object-contain"
                                priority
                            />
                        </div>
                    </div>

                    <div className="md:col-span-4 text-white text-left space-y-3">
                        <h4 className="text-xl font-black tracking-tight">Contact</h4>
                        <div className="flex flex-col space-y-1.5 font-bold text-[15px] text-white tracking-wide">
                            <a href="mailto:info@myremoteteams.com" className="hover:text-[#001eff] transition-colors duration-200 w-fit">
                                info@myremoteteams.com
                            </a>
                            <a href="tel:+13057246731" className="hover:text-[#001eff] transition-colors duration-200 w-fit">
                                +1 (305) 724-6731
                            </a>
                        </div>

                        <div className="flex items-center gap-4 pt-1">
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white hover:text-[#001eff] transition-all duration-200 transform hover:scale-105 block"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-6 h-6 block" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                                </svg>
                            </a>

                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white hover:text-[#001eff] transition-all duration-200 transform hover:scale-105 block"
                                aria-label="Instagram"
                            >
                                <svg className="w-6 h-6 block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </a>

                            <a
                                href="https://wa.me/13057246731"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white hover:text-[#001eff] transition-all duration-200 transform hover:scale-105 block"
                                aria-label="WhatsApp"
                            >
                                <svg className="w-6 h-6 block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="md:col-span-3 text-white text-left space-y-3">
                        <h4 className="text-xl font-black tracking-tight">Useful Links</h4>
                        <ul className="flex flex-col space-y-1.5 font-bold text-sm tracking-wide">
                            <li>
                                <Link href="/why-rt" className="hover:text-[#001eff] transition-colors duration-200 block w-fit">
                                    Why RT
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/hr-partner" className="hover:text-[#001eff] transition-colors duration-200 block w-fit">
                                    HR Partner
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/back-office-support" className="hover:text-[#001eff] transition-colors duration-200 block w-fit">
                                    Back Office Support
                                </Link>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="w-full border-t border-white/30 pt-5 text-center">
                    <p className="text-white font-bold text-sm tracking-wider opacity-90">
                        Remote Teams © 2026 All rights reserved
                    </p>
                </div>

            </div>
        </footer>
    );
}