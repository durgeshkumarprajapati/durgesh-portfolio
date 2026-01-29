import React from 'react';
import { Section } from './ui/Section';

export const Experience = () => {
    return (
        <Section id="experience">
            <h2 className="text-3xl font-bold text-center mb-12">
                <span className="text-[var(--primary)] font-mono">02.</span> Professional Experience
            </h2>

            <div className="max-w-4xl mx-auto">
                <div className="relative border-l-2 border-[var(--border)] pl-8 py-2 ml-4 md:ml-0">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[var(--primary)] ring-4 ring-white" />

                    <div className="bg-white p-6 md:p-8 rounded-2xl border border-[var(--border)] shadow-sm">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-[var(--foreground)]">Software Engineer</h3>
                                <p className="text-[var(--primary)] font-medium">Palm Infotech - Mobile App Development Company</p>
                                <p className="text-sm text-[var(--secondary)] mt-1">Surat, Gujarat</p>
                            </div>
                            <span className="inline-block mt-2 md:mt-0 px-3 py-1 bg-sky-50 text-[var(--primary)] text-sm font-mono rounded-full self-start">
                                Aug 2023 – Present
                            </span>
                        </div>

                        <ul className="space-y-3 text-[var(--foreground)] list-disc list-outside ml-4">
                            <li>
                                Proficient in crafting sophisticated SQL queries, stored procedures, and data models using MySQL, enhancing database functionality and operational efficiency.
                            </li>
                            <li>
                                Expert in optimizing SQL queries and database structures, significantly improving performance and system responsiveness.
                            </li>
                            <li>
                                Utilize advanced data analysis techniques to inform strategic decision-making and optimize business processes, contributing to data-driven growth initiatives.
                            </li>
                            <li>
                                Proficient in the ETL (Extract, Transform, Load) process, ensuring seamless data integration and transformation across systems.
                            </li>
                            <li>
                                Experienced in designing, implementing, and optimizing ETL workflows for data warehousing and business intelligence applications.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </Section>
    );
};
