import { motion, type Variants } from 'framer-motion'

const Section = (props: React.HTMLAttributes<HTMLDivElement>) => {
    return (
        <section
            className="responsive-section"
            style={{
                minHeight: '100vh',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '0 10vw', // Responsive padding in CSS can override this if needed, but 10vw is generally safe
                position: 'relative'
            }}
            {...props}
        />
    )
}

// Subtle Fade Animation
const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
}

export const Overlay = () => {
    return (
        <div style={{ width: '100%' }}>

            <style>{`
                /* Inline responsive styles for simplicity in this component */
                @media (max-width: 768px) {
                    h1 { font-size: 3.5rem !important; }
                    h2 { font-size: 2.5rem !important; }
                    .skills-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
                    .project-flex { gap: 4rem !important; }
                    .contact-links { flex-direction: column; gap: 1rem !important; }
                    .section-padding { padding: 0 5vw !important; }
                }
            `}</style>

            {/* Hero - Left */}
            <Section id="introduction">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                    <span className="uppercase-label">Introduction</span>
                    <h1 style={{ marginBottom: '1.5rem', fontSize: '5vw', lineHeight: 1.1 }}>
                        Shimo<span style={{ color: '#444' }}>.</span><br />
                        Software Developer
                    </h1>
                    <p style={{ maxWidth: '400px', marginBottom: '3rem', fontSize: '1.1rem' }}>
                        Building fast, scalable, and immersive digital experiences with intent and precision.
                    </p>
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <a href="#projects" style={{ borderBottom: '1px solid #fff', paddingBottom: '4px', textDecoration: 'none', color: 'white' }}>View Projects</a>
                        <a href="#contact" style={{ color: '#666', textDecoration: 'none' }}>Contact</a>
                    </div>
                </motion.div>
            </Section>

            {/* About - Right */}
            <Section id="about" style={{ alignItems: 'flex-end', textAlign: 'right', paddingRight: '10vw' }}>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ maxWidth: '600px' }}>
                    <span className="uppercase-label">Philosophy</span>
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem', lineHeight: 1.2 }}>
                        Simple ideas.<br />Solid execution.
                    </h2>
                    <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                        I focus on clean, performant applications. Structure, speed, and user experience are paramount.
                    </p>
                    <p>
                        I thrive on systems that scale and interfaces that feel alive without screaming for attention.
                    </p>
                </motion.div>
            </Section>

            {/* Skills - Left */}
            <Section id="expertise">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                    <span className="uppercase-label">Expertise</span>
                    <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginTop: '2rem', maxWidth: '800px' }}>
                        <div>
                            <h3 style={{ borderBottom: '1px solid #333', paddingBottom: '1rem', marginBottom: '1.5rem', color: '#fff', textTransform: 'none', letterSpacing: '0' }}>Tech Stack</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                <li style={{ marginBottom: '0.8rem', opacity: 0.7 }}>Flutter & Dart</li>
                                <li style={{ marginBottom: '0.8rem', opacity: 0.7 }}>TypeScript / JavaScript</li>
                                <li style={{ marginBottom: '0.8rem', opacity: 0.7 }}>React & Three.js</li>
                                <li style={{ marginBottom: '0.8rem', opacity: 0.7 }}>Firebase</li>
                            </ul>
                        </div>
                        <div>
                            <h3 style={{ borderBottom: '1px solid #333', paddingBottom: '1rem', marginBottom: '1.5rem', color: '#fff', textTransform: 'none', letterSpacing: '0' }}>Focus Areas</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                <li style={{ marginBottom: '0.8rem', opacity: 0.7 }}>Performance Tuning</li>
                                <li style={{ marginBottom: '0.8rem', opacity: 0.7 }}>Motion Systems</li>
                                <li style={{ marginBottom: '0.8rem', opacity: 0.7 }}>Architecture</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </Section>

            {/* Projects - Right */}
            <Section id="projects" style={{ height: 'auto', minHeight: '100vh', paddingTop: '15vh', paddingBottom: '15vh', alignItems: 'flex-end', textAlign: 'right', paddingRight: '10vw' }}>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ width: '100%', maxWidth: '600px' }}>
                    <span className="uppercase-label" style={{ marginBottom: '4rem' }}>Selected Works</span>

                    <div className="project-flex" style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
                        <ProjectItem
                            number="01"
                            title="Community Chat"
                            problem="Users lacked a noise-free, real-time community space for focused collaboration."
                            solution="Architected a real-time messaging engine with Flutter and Firebase Firestore."
                            tech="Flutter, Dart, Firebase, Cloud Functions"
                            outcome="Scaled to 500+ active users with sub-100ms message latency."
                            align="right"
                        />
                        <ProjectItem
                            number="02"
                            title="Media Stream"
                            problem="Inefficient media handling led to high data usage and poor offline availability."
                            solution="Developed a custom caching layer and streaming optimization logic for Android."
                            tech="Android, Dart, SQLite, FFmpeg"
                            outcome="Reduced data overhead by 40% while maintaining 4K playback stability."
                            align="right"
                        />
                        <ProjectItem
                            number="03"
                            title="Dev Utilities"
                            problem="Manual workflow repetition accounted for 15% of daily developer overhead."
                            solution="Built a suite of automated scripts and a custom IDE companion tool."
                            tech="JavaScript, Node.js, Shell Scripts"
                            outcome="Automated 20+ core tasks, reclaiming nearly an hour of daily momentum."
                            align="right"
                        />
                    </div>
                </motion.div>
            </Section>

            {/* Contact - Left */}
            <Section id="contact">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                    <span className="uppercase-label">Contact</span>
                    <h2 style={{ fontSize: '4.5rem', marginBottom: '2.5rem', lineHeight: 1.1, wordBreak: 'break-word' }}>Let's build<br />together.</h2>
                    <div style={{ marginBottom: '3rem' }}>
                        <a href="mailto:shimoarnaud22@gmail.com" style={{ fontSize: 'clamp(1.2rem, 4vw, 1.75rem)', display: 'block', marginBottom: '1rem', borderBottom: '1px solid #333', width: 'fit-content', paddingBottom: '8px', color: 'white', textDecoration: 'none' }}>
                            shimoarnaud22@gmail.com
                        </a>
                    </div>

                    <div className="contact-links" style={{ display: 'flex', gap: '2.5rem', marginTop: '3rem', opacity: 0.5 }}>
                        <a href="https://github.com/arartz" target="_blank" style={{ color: 'white', textDecoration: 'none' }}>GitHub</a>
                        <a href="https://www.linkedin.com/in/arakaze-arnaud-459629380/" target="_blank" style={{ color: 'white', textDecoration: 'none' }}>LinkedIn</a>
                        <a href="https://instagram.com/_arakaze__" target="_blank" style={{ color: 'white', textDecoration: 'none' }}>Instagram</a>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            marginTop: '4rem',
                            padding: '1rem 2rem',
                            backgroundColor: '#fff',
                            color: '#000',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}
                        onClick={() => alert('PDF CV Download initiated...')}
                    >
                        Auto-Generated CV
                    </motion.button>
                </motion.div>
            </Section>

        </div>
    )
}

interface ProjectItemProps {
    number: string
    title: string
    problem: string
    solution: string
    tech: string
    outcome: string
    align?: 'left' | 'right'
}

const ProjectItem = ({ number, title, problem, solution, tech, outcome, align }: ProjectItemProps) => (
    <div
        style={{
            borderTop: '1px solid #222',
            paddingTop: '3rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            alignItems: align === 'right' ? 'flex-end' : 'flex-start'
        }}
    >
        <span style={{ fontFamily: 'monospace', opacity: 0.4, fontSize: '1rem' }}>{number}</span>
        <h3 style={{ fontSize: '2.5rem', color: '#fff', textTransform: 'none', letterSpacing: '-0.02em', margin: 0 }}>{title}</h3>

        <div style={{ display: 'grid', gap: '1rem', opacity: 0.8, maxWidth: '500px' }}>
            <p><strong>Problem:</strong> {problem}</p>
            <p><strong>Solution:</strong> {solution}</p>
            <p><strong>Outcome:</strong> {outcome}</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap', justifyContent: align === 'right' ? 'flex-end' : 'flex-start' }}>
            {tech.split(', ').map((t: string) => (
                <span key={t} style={{ fontSize: '0.7rem', border: '1px solid #333', padding: '0.4rem 0.8rem', borderRadius: '4px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t}</span>
            ))}
        </div>
    </div>
)
