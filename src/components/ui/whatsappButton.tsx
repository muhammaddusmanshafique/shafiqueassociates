"use client"
import Image from "next/image";
import React from "react";


const WhatsAppButton: React.FC = () => {
    const phoneNumber = "+92 3214470142";

    const handleClick = () => {
        const url = `https://wa.me/message/HOXSMJCYONU5B1${phoneNumber}`;
        window.open(url, "_blank");

        // https://wa.me/message/HOXSMJCYONU5B1
    };

    return (
        <button
            onClick={handleClick}
            className="fixed bottom-8 right-10 shadow-xl animate-bounce"
        >
            <Image src={"/logoo.png"} alt={"whatsapp"} width={40} height={40} className="bg-white rounded-full" />
        </button>
    );
};

export default WhatsAppButton;
