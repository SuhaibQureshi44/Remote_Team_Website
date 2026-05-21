'use client';

import React from 'react';

export default function WhatsAppButton() {
    const whatsappUrl = "https://wa.me/13057246731?text=Hi,%20I'm%20interested%20in%20your%20services!";

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            suppressHydrationWarning={true}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#20ba5a] active:scale-95 group"
            aria-label="Contact us on WhatsApp"
        >
            <svg
                className="w-8 h-8 fill-white transition-transform duration-300 group-hover:rotate-12"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M12.004 0C5.374 0 0 5.373 0 12c0 2.112.551 4.165 1.597 5.976L.055 24l6.191-1.623A11.932 11.932 0 0012.004 24c6.629 0 12.004-5.373 12.004-12s-5.375-12-12.004-12zm6.985 16.993c-.287.808-1.42 1.485-2.229 1.603-.553.081-1.277.143-3.71-.863-3.111-1.285-5.111-4.447-5.266-4.653-.154-.206-1.252-1.666-1.252-3.177 0-1.511.791-2.254 1.074-2.547.283-.294.619-.368.825-.368.206 0 .412.002.593.01.186.008.435-.072.68.514.253.608.863 2.103.938 2.257.075.154.124.334.02.541-.103.206-.155.334-.309.515-.155.18-.325.402-.464.541-.155.154-.316.323-.134.634.182.312.809 1.334 1.734 2.158.1.1.2.1.3.1l.4-.2c.2-.1.4-.3.6-.5.2-.2.3-.4.5-.4.2 0 .4.1.6.2.2.1 1.4.7 1.6.8.2.1.3.2.4.3.1.2.1.7-.2 1.5z" />
            </svg>

            <span className="absolute right-16 scale-0 transition-all rounded bg-black/80 p-2 text-xs text-white group-hover:scale-100 font-bold whitespace-nowrap">
                Chat with us!
            </span>
        </a>
    );
}