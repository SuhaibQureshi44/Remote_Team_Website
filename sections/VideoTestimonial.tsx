'use client';

import React, { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function VideoTestimonial() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isMuted, setIsMuted] = useState(true);

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(videoRef.current.muted);
        }
    };

    return (
        <section className="w-full bg-slate-50 py-16 px-6 md:px-10 overflow-hidden">
            <div className="w-full max-w-[1440px] mx-auto flex flex-col items-center">

                <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-[#1e293b] tracking-tight leading-tight">
                        The Right People, Anytime, Anywhere
                    </h2>
                    <p className="text-[#64748b] text-sm sm:text-base lg:text-[16px] font-medium max-w-2xl mx-auto leading-relaxed">
                        Discover how we&apos;ve helped businesses like yours achieve their goals with exceptional remote professionals.
                    </p>
                    <div className="w-14 h-1 bg-[#1ed796] rounded-full mx-auto mt-3" />
                </div>

                <div className="w-full max-w-[860px] relative rounded-2xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.07)] bg-black aspect-video group">

                    <video
                        ref={videoRef}
                        src="/video.mp4"
                        className="w-full h-full object-cover pointer-events-none"
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                    />

                    <button
                        onClick={toggleMute}
                        suppressHydrationWarning={true}
                        className="absolute bottom-5 right-5 z-30 bg-black/70 hover:bg-black/90 backdrop-blur-md text-white border border-white/10 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold tracking-wide flex items-center gap-2 transition-all duration-200 cursor-pointer active:scale-95 shadow-md select-none"
                    >
                        {isMuted ? (
                            <>
                                <VolumeX className="w-4 h-4 text-white stroke-[2.5]" />
                            </>
                        ) : (
                            <>
                                <Volume2 className="w-4 h-4 text-[#1ed796] stroke-[2.5]" />
                            </>
                        )}
                    </button>

                    <div className="absolute inset-0 bg-transparent pointer-events-none z-10" />

                </div>

            </div>
        </section>
    );
}