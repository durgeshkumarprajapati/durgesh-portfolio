import React from 'react';
import Image from 'next/image';
import { Section } from './ui/Section';

export const Hero = () => {
    return (
        <Section id="home" className="pt-24 pb-12 md:pt-32 md:pb-16 text-center">
            <div className="space-y-8 flex flex-col items-center">

                {/* Profile Image Removed as per request */}
                {/* <div className="relative w-48 h-48 md:w-56 md:h-56 mb-8 group">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--primary)] to-orange-400 animate-spin-slow opacity-70 blur-md group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-1 rounded-full bg-white p-1 shadow-2xl z-10">
                        <div className="w-full h-full rounded-full overflow-hidden relative border border-slate-100">
                            <Image
                                src="/Profileimage.png"
                                alt="Durgesh Kumar Prajapati"
                                fill
                                className="object-cover"
                                priority
                                unoptimized={true}
                            />
                        </div>
                    </div>
                </div> */}

                <div className="space-y-6 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[var(--foreground)] uppercase">
                        Durgesh Kumar Prajapati
                    </h1>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm md:text-base text-[var(--secondary)] font-medium">
                        <a href="tel:+919109412766" className="hover:text-[var(--primary)] transition-colors">
                            +91 9109412766
                        </a>
                        <span className="hidden md:inline text-gray-300">|</span>
                        <a href="mailto:durgeshkumarprajapati96@gmail.com" className="hover:text-[var(--primary)] transition-colors">
                            durgeshkumarprajapati96@gmail.com
                        </a>
                        <span className="hidden md:inline text-gray-300">|</span>
                        <a
                            href="https://www.linkedin.com/in/durgesh-prajapati-8a2999240/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[var(--primary)] transition-colors"
                        >
                            LinkedIn Profile
                        </a>
                        <span className="hidden md:inline text-gray-300">|</span>
                        <a
                            href="https://github.com/durgeshkumarprajapati?tab=repositories"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[var(--primary)] transition-colors"
                        >
                            GitHub Profile
                        </a>
                    </div>

                    <div className="mt-8 md:mt-12 max-w-3xl mx-auto space-y-6 text-left">
                        <div className="bg-white p-6 md:p-8 rounded-2xl border border-[var(--border)] shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[var(--primary)]">
                                    <path d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                                </svg>
                            </div>

                            <h2 className="text-sm font-mono text-[var(--primary)] mb-4 tracking-wider uppercase flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                                SELECT * FROM Profile_Summary
                            </h2>
                            <div className="space-y-4 text-[var(--foreground)] leading-relaxed relative z-10">
                                <p>
                                    Having 2.6+ years of professional experience in full-stack development, specializing in
                                    <span className="font-semibold text-[var(--primary)]"> React Native (Expo)</span>,
                                    <span className="font-semibold text-[var(--primary)]"> Node.js</span>, and
                                    <span className="font-semibold text-[var(--primary)]"> NestJS</span> with strong backend expertise.
                                </p>
                                <p>
                                    Proficient in SQL development, including query optimization, data modeling, stored procedures, and performance tuning for scalable systems indexing to enhance system performance.
                                </p>
                                <p>
                                    Experienced in building end-to-end mobile and backend solutions with RESTful APIs, modular architecture, and efficient data flow.
                                    Hands-on experience with ETL processes, API integration, and Postman testing, delivering robust, data-driven, and high-performance applications.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};
