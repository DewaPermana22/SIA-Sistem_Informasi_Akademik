'use client'
import FeatureItem from "@/components/atoms/element/feature-item";
import FloatingElement from "@/components/atoms/element/floating-element";
import { featuresAboutSection, floatingElementsAboutSection, iconElementsAboutSection } from "@/config/element";
import React from "react";

const AboutSection = () => {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingElementsAboutSection.map((element, index) => (
          <FloatingElement key={index} element={element} />
        ))}
      </div>
      
      <section id="about" className="relative z-10 bg-gradient-to-br from-slate-50/80 via-white/60 to-indigo-50/40 backdrop-blur-sm flex flex-col lg:flex-row items-center justify-evenly gap-0 lg:gap-[90px] px-10 md:px-15 py-12 md:py-20 lg:py-24 text-slate-800">
        <div className="relative h-full object-contain group">
          {iconElementsAboutSection.map((element, index) => (
            <FloatingElement key={index} element={element} />
          ))}
          <object className="w-[250px] lg:w-sm drop-shadow-lg transform transition-transform duration-700 ease-out" data="/svg/2.svg" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-200/10 to-indigo-200/10 rounded-3xl blur-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-700 ease-out"></div>
        </div>
        
        <div className="w-full flex flex-col gap-6 justify-start px-0 md:px-10 lg:px-0">
          <div className="relative">
            <h1 className="text-[28px] lg:text-[36px] font-author leading-[38px] lg:leading-[54px] bg-gradient-to-r from-indigo-800 via-blue-700 to-indigo-600 bg-clip-text text-transparent font-bold drop-shadow-sm">
              Tentang Jurusan RPL SMKN 8 JEMBER
            </h1>
            <div className="absolute -bottom-2 left-0 w-24 h-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full opacity-70"></div>
          </div>
          
          <p className="text-[14px] lg:text-[16px] text-slate-600 text-justify leading-[28px] lg:leading-[32px] font-regular">
            Di SMKN 8, jurusan{" "}
            <span className="font-semibold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Rekayasa Perangkat Lunak (RPL)
            </span>{" "}
            membekali siswa dengan keterampilan dalam merancang, mengembangkan, dan mengelola solusi perangkat lunak sesuai standar industri. Dengan dasar yang kuat pada pemrograman, manajemen basis data, dan perancangan sistem, siswa dipersiapkan menjadi profesional yang siap menghadapi tantangan di era digital.
          </p>
          
          <ul className="hidden lg:flex flex-col gap-6 justify-start mt-4">
            {featuresAboutSection.map((feature, index) => (
              <FeatureItem key={index} feature={feature} />
            ))}
          </ul>
          
          <div className="lg:hidden flex flex-col gap-4 mt-4">
            {featuresAboutSection.map((feature, index) => (
              <FeatureItem key={index} feature={feature} isMobile={true} />
            ))}
          </div>
        </div>
      </section>
      
      <style jsx>{`
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-10px) translateX(5px); }
          50% { transform: translateY(-15px) translateX(-3px); }
          75% { transform: translateY(-5px) translateX(8px); }
        }
      `}</style>
    </div>
  );
};

export default AboutSection;