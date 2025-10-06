import { logos } from "@/config/mou-logos";
import Image from "next/image";
import React from "react";

const SectionKerjaSama = () => {
    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <h4 className="text-center text-lg font-bold mb-8 md:text-xl">KERJASAMA INDUSTRI</h4>
            <div className="overflow-hidden w-full py-12 relative">
                <div className="flex justify-evenly items-center flex-wrap gap-8">
                    {logos.map((logo, index) => (
                        <div
                            key={index}
                            className={`relative h-auto mx-4 ${logo.width === 90 ? 'max-w-[90px]' : 'max-w-[170px]'}`}
                        >
                            <Image
                                src={logo.src}
                                alt={logo.alt}
                                width={logo.width}
                                height={logo.height}
                                className="grayscale hover:grayscale-0 transition-all duration-300 object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SectionKerjaSama;