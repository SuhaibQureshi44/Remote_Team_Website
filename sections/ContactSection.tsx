'use client';

import React, { useState, useRef, useEffect } from 'react';

const SERVICE_OPTIONS = [
    'Recruiting',
    'Staff Augmentation',
    'Outsourcing',
    'Bookkeeping',
    'Other'
];

interface FormFields {
    name: string;
    email: string;
    company: string;
    employees: string;
    city: string;
    phone: string;
    service: string;
    message: string;
    termsAccepted: boolean;
    privacyAccepted: boolean;
}

export default function ContactSection() {
    const [formData, setFormData] = useState<FormFields>({
        name: '',
        email: '',
        company: '',
        employees: '',
        city: '',
        phone: '',
        service: '',
        message: '',
        termsAccepted: false,
        privacyAccepted: false,
    });

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: boolean }>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: false }));
        }
    };

    const handleCheckboxChange = (name: 'termsAccepted' | 'privacyAccepted') => {
        setFormData(prev => ({ ...prev, [name]: !prev[name] }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: false }));
        }
    };

    const handleSelectOption = (option: string) => {
        setFormData(prev => ({ ...prev, service: option }));
        setIsDropdownOpen(false);
        if (errors.service) {
            setErrors(prev => ({ ...prev, service: false }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: { [key: string]: boolean } = {};

        if (!formData.name.trim()) newErrors.name = true;
        if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = true;
        if (!formData.company.trim()) newErrors.company = true;
        if (!formData.employees.trim()) newErrors.employees = true;
        if (!formData.city.trim()) newErrors.city = true;
        if (!formData.phone.trim()) newErrors.phone = true;
        if (!formData.service) newErrors.service = true;
        if (!formData.message.trim()) newErrors.message = true;
        if (!formData.termsAccepted) newErrors.termsAccepted = true;
        if (!formData.privacyAccepted) newErrors.privacyAccepted = true;

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
        } else {
            setErrors({});
            setIsSubmitted(true);

            setTimeout(() => {
                setIsSubmitted(false);
                setFormData({
                    name: '',
                    email: '',
                    company: '',
                    employees: '',
                    city: '',
                    phone: '',
                    service: '',
                    message: '',
                    termsAccepted: false,
                    privacyAccepted: false,
                });
            }, 3000);
        }
    };

    return (
        <section className="w-full bg-[#001eff] py-14 px-6 md:px-10 overflow-hidden">
            <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

                <div className="lg:col-span-5 text-white space-y-3 flex flex-col items-start text-left w-full">
                    <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black tracking-tight leading-tight">
                        Start Building <br /> Your Team
                    </h2>
                    <p className="text-base sm:text-lg lg:text-[18px] font-bold text-white/90">
                        Let's Make Hiring Effortless
                    </p>
                    <div className="w-14 h-1 bg-[#1ed796] rounded-full" />

                    <p className="text-white/80 text-xs sm:text-sm lg:text-[14px] max-w-sm font-medium leading-relaxed pt-2">
                        Ready to scale your business with the best remote talent? Let's work together to find the right people for your team.
                    </p>
                </div>

                <div className="lg:col-span-7 w-full max-w-2xl lg:ml-auto">
                    <form onSubmit={handleSubmit} className="w-full space-y-3.5">

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <input
                                suppressHydrationWarning={true}
                                type="text"
                                name="name"
                                placeholder="Contact Name"
                                value={formData.name}
                                onChange={handleInputChange}
                                className={`w-full bg-transparent text-white placeholder-white/70 border text-sm px-4 py-3 rounded-lg focus:outline-none transition-all ${errors.name ? 'border-red-400 bg-red-500/10' : 'border-white/40 focus:border-white'
                                    }`}
                            />

                            <input
                                suppressHydrationWarning={true}
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className={`w-full bg-transparent text-white placeholder-white/70 border text-sm px-4 py-3 rounded-lg focus:outline-none transition-all ${errors.email ? 'border-red-400 bg-red-500/10' : 'border-white/40 focus:border-white'
                                    }`}
                            />

                            <input
                                suppressHydrationWarning={true}
                                type="text"
                                name="company"
                                placeholder="Company"
                                value={formData.company}
                                onChange={handleInputChange}
                                className={`w-full bg-transparent text-white placeholder-white/70 border text-sm px-4 py-3 rounded-lg focus:outline-none transition-all ${errors.company ? 'border-red-400 bg-red-500/10' : 'border-white/40 focus:border-white'
                                    }`}
                            />

                            <input
                                suppressHydrationWarning={true}
                                type="number"
                                name="employees"
                                placeholder="Number of Employees"
                                value={formData.employees}
                                onChange={handleInputChange}
                                className={`w-full bg-transparent text-white placeholder-white/70 border text-sm px-4 py-3 rounded-lg focus:outline-none transition-all ${errors.employees ? 'border-red-400 bg-red-500/10' : 'border-white/40 focus:border-white'
                                    }`}
                            />

                            <input
                                suppressHydrationWarning={true}
                                type="text"
                                name="city"
                                placeholder="City"
                                value={formData.city}
                                onChange={handleInputChange}
                                className={`w-full bg-transparent text-white placeholder-white/70 border text-sm px-4 py-3 rounded-lg focus:outline-none transition-all ${errors.city ? 'border-red-400 bg-red-500/10' : 'border-white/40 focus:border-white'
                                    }`}
                            />

                            <input
                                suppressHydrationWarning={true}
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className={`w-full bg-transparent text-white placeholder-white/70 border text-sm px-4 py-3 rounded-lg focus:outline-none transition-all ${errors.phone ? 'border-red-400 bg-red-500/10' : 'border-white/40 focus:border-white'
                                    }`}
                            />
                        </div>

                        <div ref={dropdownRef} className="relative w-full">
                            <button
                                type="button"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className={`w-full bg-transparent text-left text-white px-4 py-3 rounded-lg border text-sm flex items-center justify-between focus:outline-none cursor-pointer transition-all ${errors.service ? 'border-red-400 bg-red-500/10' : 'border-white/40 focus:border-white'
                                    }`}
                            >
                                <span className={formData.service ? 'text-white font-medium' : 'text-white/70'}>
                                    {formData.service || 'What service are you interested in?'}
                                </span>
                                <svg
                                    className={`w-4 h-4 text-white transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : 'rotate-0'}`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            <div
                                className={`absolute left-0 right-0 mt-1 bg-[#001bef] border border-white/20 rounded-xl shadow-2xl overflow-hidden z-50 transition-all duration-300 origin-top ${isDropdownOpen
                                    ? 'opacity-100 scale-100 translate-y-0 visible'
                                    : 'opacity-0 scale-95 -translate-y-2 invisible pointer-events-none'
                                    }`}
                            >
                                <div className="py-1 max-h-48 overflow-y-auto">
                                    {SERVICE_OPTIONS.map((option, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => handleSelectOption(option)}
                                            className="w-full text-left text-white px-4 py-2 text-sm font-semibold hover:bg-[#1ed796] hover:text-[#001eff] transition-colors duration-150 cursor-pointer"
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="w-full">
                            <textarea
                                name="message"
                                placeholder="Message"
                                rows={3}
                                value={formData.message}
                                onChange={handleInputChange}
                                className={`w-full bg-transparent text-white placeholder-white/70 border text-sm px-4 py-3 rounded-lg focus:outline-none transition-all resize-none ${errors.message ? 'border-red-400 bg-red-500/10' : 'border-white/40 focus:border-white'
                                    }`}
                            />
                        </div>

                        <div className="space-y-2 pt-1">
                            <label className="flex items-start gap-2.5 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    checked={formData.termsAccepted}
                                    onChange={() => handleCheckboxChange('termsAccepted')}
                                    className="sr-only peer"
                                />
                                <div className={`w-4 h-4 mt-0.5 rounded border flex flex-shrink-0 items-center justify-center transition-all ${errors.termsAccepted
                                    ? 'border-red-400 bg-red-500/20'
                                    : 'border-white/40 peer-checked:bg-[#1ed796] peer-checked:border-[#1ed796]'
                                    }`}>
                                    <svg className="w-3 h-3 text-white stroke-[3.5] fill-none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="text-white/80 text-[11.5px] sm:text-[12px] leading-tight">
                                    By clicking "Submit", I agree to the <span className="underline font-bold hover:text-white">Terms and Conditions</span>, receive automated communications, and understand this consent is optional.
                                </span>
                            </label>

                            <label className="flex items-start gap-2.5 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    checked={formData.privacyAccepted}
                                    onChange={() => handleCheckboxChange('privacyAccepted')}
                                    className="sr-only peer"
                                />
                                <div className={`w-4 h-4 mt-0.5 rounded border flex flex-shrink-0 items-center justify-center transition-all ${errors.privacyAccepted
                                    ? 'border-red-400 bg-red-500/20'
                                    : 'border-white/40 peer-checked:bg-[#1ed796] peer-checked:border-[#1ed796]'
                                    }`}>
                                    <svg className="w-3 h-3 text-white stroke-[3.5] fill-none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <span className="text-white/80 text-[11.5px] sm:text-[12px] leading-tight">
                                    By clicking "Submit", I agree to the <span className="underline font-bold hover:text-white">Privacy Policy</span>.
                                </span>
                            </label>
                        </div>

                        <div className="pt-2">
                            <button
                                suppressHydrationWarning={true}
                                type="submit"
                                className="w-full bg-[#1ed796] hover:bg-white text-[#001eff] hover:text-[#001eff] font-black py-3 rounded-lg text-base tracking-wide transition-all duration-300 ease-in-out active:scale-[0.99] shadow-md cursor-pointer focus:outline-none"
                            >
                                Send
                            </button>
                        </div>

                        {isSubmitted && (
                            <div className="w-full bg-[#1ed796]/20 border border-[#1ed796] text-white font-bold p-3 text-sm rounded-lg text-center transition-all animate-fade-in">
                                Form submitted successfully! Connecting with your strategy grid...
                            </div>
                        )}

                    </form>
                </div>

            </div>
        </section>
    );
}