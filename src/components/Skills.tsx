import React from 'react';
import { Section } from './ui/Section';

const SkillGroup = ({ title, skills }: { title: string, skills: string[] }) => (
    <div className="bg-white p-6 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] transition-colors shadow-sm">
        <h3 className="font-mono text-sm text-[var(--secondary)] mb-3">{title}</h3>
        <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
                <span
                    key={skill}
                    className="px-3 py-1 bg-slate-50 text-sm font-medium text-[var(--foreground)] rounded-md border border-slate-100"
                >
                    {skill}
                </span>
            ))}
        </div>
    </div>
);

export const Skills = () => {
    return (
        <Section id="skills" className="bg-slate-50/50">
            <div className="space-y-8">
                <h2 className="text-3xl font-bold text-center mb-12">
                    <span className="text-[var(--primary)] font-mono">01.</span> Technical Skills
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <SkillGroup
                        title="Languages & APIs"
                        skills={['NodeJS', 'NestJS', 'ReactNative (Expo)', 'RESTful APIs', 'JSON/XML', 'SQL', 'JavaScript', 'MongoDB']}
                    />
                    <SkillGroup
                        title="Databases"
                        skills={['SQL Server', 'MySQL', 'PostgreSQL', 'NoSQL', 'Oracle']}
                    />
                    <SkillGroup
                        title="Database Development"
                        skills={['Database Design', 'Query Optimization', 'Indexing', 'Stored Procedures', 'ETL Processes', 'Data Modeling']}
                    />
                    <SkillGroup
                        title="Tools"
                        skills={['JIRA', 'GIT', 'Postman', 'VSCode', 'Swagger UI', 'TortoiseSVN']}
                    />
                    <SkillGroup
                        title="Operating Systems"
                        skills={['Windows', 'UNIX/Linux']}
                    />
                    <SkillGroup
                        title="Core Competencies"
                        skills={['Systems Integration', 'Team Collaboration', 'Agile Methodology', 'Database Management', 'Data Analysis', 'Problem Solving']}
                    />
                </div>
            </div>
        </Section>
    );
};
