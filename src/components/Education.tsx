import React from 'react';
import { Section } from './ui/Section';

const EducationItem = ({ title, institution, year }: { title: string, institution: string, year: string }) => (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 border-b border-[var(--border)] last:border-0">
        <div>
            <h4 className="font-bold text-[var(--foreground)]">{title}</h4>
            <p className="text-sm text-[var(--secondary)]">{institution}</p>
        </div>
        <span className="text-sm font-mono text-[var(--primary)] mt-1 sm:mt-0">{year}</span>
    </div>
);

export const Education = () => {
    return (
        <Section id="education">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Education Column */}
                <div>
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                        <span className="text-[var(--primary)] font-mono">04.</span> Education
                    </h2>
                    <div className="bg-white p-6 rounded-xl border border-[var(--border)] shadow-sm">
                        <EducationItem
                            title="BIA (SQL, Python) NASSCOM"
                            institution="Joseph Sriharsha & Mary Indraja Educational Society Hyderabad | DDU-GKY"
                            year="2023"
                        />
                        <EducationItem
                            title="B.C.A"
                            institution="MCU Bhopal"
                            year="2021"
                        />
                        <EducationItem
                            title="12th Grade"
                            institution="Govt. Boys H.S. School, Rewa (MPBSE)"
                            year="2018"
                        />
                        <EducationItem
                            title="10th Grade"
                            institution="Govt. Boys H.S. School, Rewa (MPBSE)"
                            year="2016"
                        />
                    </div>
                </div>

                {/* Certifications & Traits Column */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <span className="text-[var(--primary)] font-mono">05.</span> Certifications
                        </h2>
                        <div className="bg-white p-6 rounded-xl border border-[var(--border)] shadow-sm">
                            <ul className="space-y-3 text-[var(--foreground)] text-sm">
                                {[
                                    "BIA Certification Course (JSMIES Bhopal) NASSCOM",
                                    "Programming with Python (SkillUp)",
                                    "Data Visualization with Power BI (GL)",
                                    "NumPy (GL)",
                                    "Python (Kaggle)",
                                    "Acquiring Data (Future Skill Prime)",
                                    "Positive Attitude" // User listed this under certifications? It's weird but I'll keep it if they asked, but wait, usually that's a trait. I'll move it to traits or just display it. Ah, user listed it at the end of Certifications list? Or maybe it was a separate heading in their resume but formatting makes it look like that.
                                    // Looking at user prompt: "Positive Attitude" is under "CERTIFICATIONS" ... wait no, "PERSONAL TRAITS" is the next heading. 
                                    // Ah, "Positive Attitude" is listed right above PERSONAL TRAITS but it might be a dangling item. 
                                    // "Acquiring Data (Future Skill Prime) \n Positive Attitude \n PERSONAL TRAITS"
                                    // I think Positive Attitude is a trait. I'll act as an intelligent agent and move it to Traits.
                                ].filter(c => c !== "Positive Attitude").map((cert, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <span className="text-[var(--primary)] mt-1">✓</span>
                                        {cert}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <span className="text-[var(--primary)] font-mono">06.</span> Personal Traits
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {[
                                "Adaptability",
                                "Teamwork",
                                "Decision Making",
                                "Leadership",
                                "Communication",
                                "Positive Attitude" // Moved here
                            ].map((trait) => (
                                <span
                                    key={trait}
                                    className="px-3 py-1.5 bg-sky-50 text-[var(--primary)] text-sm font-medium rounded-full border border-sky-100"
                                >
                                    {trait}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};
