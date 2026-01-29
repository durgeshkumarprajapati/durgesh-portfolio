import React from 'react';
import Image from 'next/image';
import { Section } from './ui/Section';

const ProjectCard = ({
    title,
    status,
    tech,
    description,
    roles,
    imageSrc
}: {
    title: string,
    status?: string,
    tech: string,
    description: string,
    roles: string[],
    imageSrc: string
}) => (
    <div className="group bg-white rounded-2xl border border-[var(--border)] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col lg:flex-row">
        {/* Image Section */}
        <div className="w-full lg:w-2/5 relative h-64 lg:h-auto overflow-hidden">
            <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors z-10" />
            <Image
                src={imageSrc}
                alt={title}
                fill
                className="object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
        </div>

        {/* Content Section */}
        <div className="w-full lg:w-3/5 p-6 md:p-8 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-[var(--foreground)]">{title}</h3>
                {status && (
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold uppercase rounded-full tracking-wide shadow-sm">
                        {status}
                    </span>
                )}
            </div>

            <div className="mb-6">
                <span className="text-xs font-mono text-[var(--secondary)] uppercase tracking-wider block mb-2">Technology Stack</span>
                <div className="flex flex-wrap gap-2">
                    {tech.split(', ').map((t, i) => (
                        <span key={i} className="px-2 py-1 bg-slate-100 text-[var(--primary)] text-xs font-medium rounded border border-slate-200">
                            {t}
                        </span>
                    ))}
                </div>
            </div>

            <p className="text-[var(--foreground)] mb-6 leading-relaxed text-sm md:text-base">
                {description}
            </p>

            <div className="mt-auto">
                <span className="text-xs font-mono text-[var(--secondary)] uppercase tracking-wider block mb-3">Key Responsibilities</span>
                <ul className="space-y-2">
                    {roles.map((role, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-[var(--foreground)]">
                            <span className="text-[var(--primary)] mt-1.5 text-[10px]">●</span>
                            <span>{role}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
);

export const Projects = () => {
    return (
        <Section id="projects" className="bg-slate-50/50">
            <h2 className="text-3xl font-bold text-center mb-12">
                <span className="text-[var(--primary)] font-mono">03.</span> Projects
            </h2>

            <div className="flex flex-col gap-12 mb-16">
                <ProjectCard
                    title="OnePay"
                    status="Live"
                    tech="MySQL, SQL Server, Stored Procedures, Indexing, Data Flow Diagrams, ETL"
                    imageSrc="/onepay.png"
                    description="OnePay is a digital payment application that provides users with a secure, fast, and reliable platform for financial transactions. It enables sending and receiving money, bill payments, and transaction tracking in real time. The system focuses on scalability and efficiency to support cashless transactions across urban and semi-urban users."
                    roles={[
                        "Designed and optimized SQL queries, stored procedures, and database schema for transaction management.",
                        "Created data flow diagrams to ensure smooth flow between payment modules.",
                        "Implemented indexing and query optimization techniques for faster transaction processing.",
                        "Developed ETL processes for integrating third-party payment gateways and internal reporting.",
                        "Contributed to transaction security by applying efficient database-level constraints and validation rules."
                    ]}
                />
                <ProjectCard
                    title="OnePay Business"
                    status="Live"
                    tech="MySQL, SQL Server, Stored Procedures, Indexing, Data Flow Diagrams, ETL"
                    imageSrc="/onepay-business.png"
                    description="OnePay Business is a merchant-focused payment solution designed to empower businesses to manage high-volume transactions, monitor cash flow, and generate financial reports. It integrates with existing financial systems to ensure secure and smooth business operations."
                    roles={[
                        "Designed database structure to support merchant onboarding and transaction management.",
                        "Developed stored procedures and queries for settlement and reconciliation modules.",
                        "Implemented performance tuning for high-volume transactions.",
                        "Supported business reporting by creating optimized queries for financial insights.",
                        "Collaborated with developers to ensure seamless API-database integration for business modules."
                    ]}
                />
                <ProjectCard
                    title="Smiilen"
                    status="Backend Optimization"
                    tech="NestJS, SQL, API Optimization, Database Design, Parallel Processing"
                    imageSrc="/restaurant.jpg"
                    description="Smiilen is a comprehensive Restaurant Management backend application where I focused on high-level API performance tuning and architectural improvements. The goal was to transform the existing system into a highly scalable and responsive solution by addressing deep-seated database and logic inefficiencies."
                    roles={[
                        "Analyzed the existing database structure and data models to identify performance bottlenecks and design inefficiencies.",
                        "Optimized complex SQL queries, reduced unnecessary joins, and improved query execution time for high-traffic APIs.",
                        "Identified and resolved N+1 query issues by implementing efficient query strategies, eager loading, and optimized data fetching mechanisms.",
                        "Improved backend performance by eliminating sequential external API calls and introducing parallel processing and optimized request handling.",
                        "Collaborated on backend improvements to ensure faster API responses, better scalability, and a smoother application experience."
                    ]}
                />
            </div>

            <div className="max-w-4xl mx-auto">
                <h3 className="text-xl font-bold mb-6 text-center text-[var(--foreground)]">Academic & Personal Projects</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                        "Food Delivery App Analysis (Python, MySQL)",
                        "User Behavior on Instagram (Python, MySQL)",
                        "Movie Ticket System from Scratch (Python, MySQL)",
                        "Employee Performance Analysis for HR Analytics (Python, MySQL)",
                        "Data Visualization: Empowering Business with Effective Insights (TATA Forage)"
                    ].map((project, idx) => (
                        <div key={idx} className="group bg-white p-5 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] transition-all hover:shadow-md flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-sky-50 group-hover:border-sky-100 transition-colors">
                                <span className="font-mono text-[var(--primary)] text-sm">{idx + 1}</span>
                            </div>
                            <span className="text-sm font-medium text-[var(--foreground)]">{project}</span>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};
