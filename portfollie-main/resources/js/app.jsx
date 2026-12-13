import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import profileImg from '../../src/assets/monumlk.jpg';
const profileImage = profileImg;
// import { AnimatePresence, eachAxis, motion } from 'framer-motion';
import { AnimatePresence, motion } from 'framer-motion';
// import axios from 'axios';
import '../css/app.css';


const navigation = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Blog', href: '#blog' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
];



// ======================= UPDATED CONTENT  =======================




const stats = [
    { value: '2+', label: 'Years of Full Stack Web Development experience' },
    { value: '10+', label: 'Real-world projects built & deployed' },
    { value: '100%', label: 'Focus on practical & scalable solutions' },
];



const skills = [
    { name: 'Laravel', level: 75, detail: 'MVC architecture, authentication, REST APIs, real-world apps' },
    { name: 'PHP', level: 70, detail: 'Core PHP, OOP, backend logic' },
    { name: 'MySQL', level: 70, detail: 'Database design, relationships, queries' },
    { name: 'HTML5', level: 90, detail: 'Semantic structure, forms' },
    { name: 'CSS3', level: 85, detail: 'Responsive design, layouts' },
    { name: 'JavaScript', level: 70, detail: 'DOM, AJAX, interactivity' },
    { name: 'jQuery', level: 65, detail: 'Event handling, AJAX' },
    { name: 'WordPress', level: 70, detail: 'Themes, Elementor' },
    { name: 'API Integration', level: 75, detail: 'REST APIs, third-party' },
    { name: 'Payment Integration', level: 80, detail: 'Stripe, Razorpay' },
];




const projects = [
    {
        title: 'Mission Laboratories Website',
        description:
            'Designed and developed a complete pharmaceutical and PCD franchise website from a Figma design, translating the layout into a responsive and professional user interface. Built the backend with Core PHP and managed product listings, pharmaceutical categories, franchise inquiries, contact requests, catalogue downloads, and dynamic content through MySQL.',
        result:
            'Delivered a polished, fully manageable business website that presents 500+ quality products, PCD franchise opportunities, and enquiry workflows while making product and business information easy for visitors and administrators to manage.',
        stack: ['Core PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
        image: 'https://image.thum.io/get/width/1200/crop/630/noanimate/https://www.missionlaboratories.co.in/updated_site/',
        live: 'https://www.missionlaboratories.co.in/updated_site/',
        source: '',
    },

    {
        title: 'RSKF Donation Platform',
        description:
            'Developed a complete full-stack donation platform using Laravel and React-style frontend integration. Designed a responsive donation experience with cart functionality, secure checkout, recurring and one-time Stripe payment options, transaction management, and a dedicated admin dashboard for monitoring donations and users.',
        result:
            'Streamlined the complete donation lifecycle, enabled secure recurring and one-time payments, and helped administrators track transactions and manage donation records efficiently.',
        stack: ['Laravel', 'PHP', 'MySQL', 'Stripe', 'JavaScript', 'Bootstrap'],
        image: 'https://image.thum.io/get/width/1200/crop/630/noanimate/https://www.radheshamka.com/',
        live: 'https://www.radheshamka.com/',
        source: '',
    },

    {
        title: 'HospiceTalk (QA & Testing)',
        description:
            'Performed manual QA testing, identified UI/UX issues, and provided improvement suggestions for a live production platform.',
        result:
            'Helped improve UI stability and reduced usability issues reported in production.',
        stack: ['Manual Testing', 'UI QA'],
        image: 'https://image.thum.io/get/width/1200/crop/630/noanimate/https://hospicetalk.com/',
        live: 'https://hospicetalk.com/',
        source: '',
    },

    {
        title: 'Linco Healthcare Website',
        description:
            'Developed a professional pharmaceutical website in WordPress with a custom-designed, responsive interface. Created and organized product content for tablets and capsules, designed modern product cards and layouts, and enhanced product presentation using images edited and prepared in Photoshop.',
        result:
            'Created a visually consistent and easy-to-browse pharmaceutical showcase that presents Linco Healthcare’s product range, PCD franchise services, manufacturing capabilities, and business offerings in a structured, engaging format.',
        stack: ['WordPress', 'PHP', 'Elementor', 'HTML5', 'CSS3', 'Photoshop'],
        image: '/images/linco-healthcare-preview.avif',
        live: 'https://lincohealthcare.com/',
        source: '',
    },

    {
        title: 'Mitokaya Life Sciences Website',
        description:
            'Developed a professional WordPress website for a pharmaceutical and nutraceutical company with a custom-designed layout and visually structured product catalogue. Designed product cards and category sections, and created an organized product browsing experience for tablets, capsules, syrups, injections, Ayurvedic formulations, and PCD pharma franchise offerings.',
        result:
            'Delivered a clean, responsive, and easy-to-navigate pharmaceutical website that presents products, franchise opportunities, company information, ratings, and enquiry options in a consistent and engaging format.',
        stack: ['WordPress', 'PHP', 'Elementor', 'HTML5', 'CSS3', 'JavaScript'],
        image: 'https://image.thum.io/get/width/1200/crop/630/noanimate/https://www.mitokayalifesciences.com/',
        live: 'https://www.mitokayalifesciences.com/',
        source: '',
    },

];



const experience = [
    {
        role: 'Full Stack Web Developer',
        company: 'Wartiz Technology',
        period: 'Jan 2026 - May 2026',
        summary:
            'Worked as a full-stack developer on production-focused web applications, contributing to membership workflows, secure payment experiences, REST APIs, and responsive admin dashboards.',
        points: [
            'Built and maintained full-stack web application features',
            'Integrated Stripe and Razorpay payment gateways',
            'Developed secure REST APIs and backend business logic',
            'Designed and optimized MySQL database structures',
            'Collaborated with the team to deliver production-ready modules',
        ],
    },
    {
        role: 'Web Developer',
        company: 'Bringle Tech',
        period: 'Oct 2025 - Dec 2025',
        summary:
            'Developed responsive web solutions for real client requirements, with a focus on clean frontend implementation, backend integrations, website functionality, and maintainable code.',
        points: [
            'Created responsive and user-friendly web interfaces',
            'Integrated frontend modules with backend APIs',
            'Implemented forms, dynamic content, and validation',
            'Fixed bugs and improved existing website functionality',
            'Tested features across multiple screen sizes and browsers',
        ],
    },
    {
        role: 'Web Developer',
        company: 'Techgeeta',
        period: 'Mar 2025 - Aug 2025',
        summary:
            'Started hands-on professional development work by building and maintaining websites, converting UI designs into responsive pages, and gaining practical experience across frontend and backend technologies.',
        points: [
            'Converted design layouts into responsive web pages',
            'Worked with HTML, CSS, JavaScript, PHP, and MySQL',
            'Built forms and basic CRUD-based features',
            'Improved website UI, responsiveness, and usability',
            'Assisted in deployment and ongoing website maintenance',
        ],
    },
];




const contactLinks = [
    { label: 'Email', value: 'monumlk01@gmail.com', href: 'mailto:monumlk01@gmail.com' },
    { label: 'GitHub', value: 'github.com/mlkmonu', href: 'https://github.com/mlkmonu' },
    { label: 'LinkedIn', value: 'linkedin.com/in/laraveldev', href: 'https://linkedin.com/in/laraveldev' },
];




const heroImage =
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80';




function App() {
    const [theme, setTheme] = useState(() => {
        const stored = window.localStorage.getItem('portfolio-theme');
        if (stored === 'light' || stored === 'dark') {
            return stored;
        }

        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    useEffect(() => {
        document.body.classList.toggle('dark', theme === 'dark');
        document.documentElement.classList.toggle('dark', theme === 'dark');
        window.localStorage.setItem('portfolio-theme', theme);
    }, [theme]);

    const yearLabel = useMemo(() => new Date().getFullYear(), []);
    const [pageHash, setPageHash] = useState(window.location.hash || '');

    useEffect(() => {
        const handleHashChange = () => setPageHash(window.location.hash || '');
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    useEffect(() => {
        const notificationKey = 'portfolio-visit-notified';

        if (window.sessionStorage.getItem(notificationKey)) return;

        window.sessionStorage.setItem(notificationKey, 'true');

        fetch('/api/visit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify({
                page: window.location.href,
                referrer: document.referrer || 'Direct visit',
                language: navigator.language || 'Unknown',
                screen: `${window.screen?.width || '?'}x${window.screen?.height || '?'}`,
                userAgent: navigator.userAgent || 'Unknown',
            }),
        }).catch(() => {
            // Notifications must never affect the visitor experience.
        });
    }, []);

    return (
        <div className="relative overflow-x-hidden">
            <BackgroundGlow />
            <Header theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
            <main className="container-shell relative z-10 pb-16 pt-12 sm:pb-24 sm:pt-16">
                {pageHash === '#admin' ? (
                    <BlogAdmin />
                ) : pageHash === '#blog' || pageHash.startsWith('#blog/') ? (
                    <BlogPage pageHash={pageHash} />
                ) : pageHash === '#reviews' ? (
                    <Reviews />
                ) : (
                    <>
                        <Hero />
                        <About />
                        <Skills />
                        <Projects />
                        <Experience />
                        <Reviews />
                        <Contact />
                    </>
                )}
            </main>
            <Footer year={yearLabel} />
            <FloatingActionSidebar />
        </div>
    );
}

function Header({ theme, onToggleTheme }) {
    return (
        <motion.header
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-0 z-30 px-3 pt-3 sm:px-5"
        >
            <div className="container-shell section-card rounded-full px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                    <a
                        href="#hero"
                        className="text-lg font-semibold tracking-wide text-slate-800 dark:text-white hover:text-brand-500 transition"
                    >
                        Monu Kumar
                    </a>

                    <nav className="hidden items-center gap-6 md:flex">
                        {navigation.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-slate-600 transition hover:text-brand-500 dark:text-slate-300 dark:hover:text-brand-300"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                   <button
    type="button"
    onClick={onToggleTheme}
    className="inline-flex items-center justify-center rounded-full p-2 border border-slate-300/70 bg-white/70 hover:scale-105 transition dark:border-slate-700 dark:bg-slate-900/60"
>
    {theme === 'dark' ? (
        // ☀️ Sun icon (light mode)
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05 5.636 5.636m12.728 0-1.414 1.414M7.05 16.95l-1.414 1.414M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
    ) : (
        // 🌙 Moon icon (dark mode)
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-700 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M21 12.79A9 9 0 0111.21 3c0-.34.02-.67.05-1A7 7 0 1019 20.95c-.33.03-.66.05-1 .05a9 9 0 003-8.21z" />
        </svg>
    )}
</button>
                </div>
            </div>
        </motion.header>
    );
}


function Hero() {
    const [imageReady, setImageReady] = useState(true);
    const [profileImageReady, setProfileImageReady] = useState(true);

    return (
        <section id="hero" className="grid gap-6 pt-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-start lg:pt-8">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="section-card relative z-10 rounded-[2rem] p-6 sm:p-8 lg:p-12"
            >
                {/* Profile Photo */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-6 flex justify-center lg:justify-start"
                >
                    <div className="relative">
                        {profileImageReady ? (
                            <img
                                src={profileImage}
                                alt="Profile Photo"
                                className="h-40 w-40 rounded-full border-4 border-white shadow-lg object-cover dark:border-slate-700"
                                onError={() => setProfileImageReady(false)}
                            />
                        ) : (
                            <div className="h-32 w-32 rounded-full border-4 border-white bg-gradient-to-br from-brand-400 to-brand-600 shadow-lg flex items-center justify-center dark:border-slate-700">
                                <span className="text-4xl font-bold text-white">MK</span>
                            </div>
                        )}
                        <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-green-500 border-4 border-white dark:border-slate-800"></div>
                    </div>
                </motion.div>

                <div className="mb-6 inline-flex rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-semibold tracking-[0.25em] text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-200">
                    Monu Kumar | Full Stack Web Developer
                </div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    Open to Freelance • Available for Web Development Projects
                </p>
                <h1 className="display-font">
                    I’m Monu Kumar and I build <span className="text-gradient">Full Stack web applications for real-world use cases like payments, subscriptions, and dashboards</span> that help businesses automate operations and grow faster.
                </h1>
                <p className="mt-6">
                    I work across frontend and backend development, building responsive web interfaces, database-driven applications, REST API integrations, admin dashboards, and secure payment solutions.

                    Helping startups and businesses turn ideas into real, scalable web applications.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                    <a
                        href="/resume.pdf"
                        download
                        className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
                    >
                        Download Resume
                    </a>

                    <a
                        href="#projects"
                        className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600 dark:bg-white dark:text-slate-950 dark:hover:bg-brand-200"
                    >
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-brand-400 dark:hover:text-brand-300"
                    >
                        Hire Me
                    </a>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="section-card rounded-[2rem] p-5 sm:p-6"
            >
                <div className="rounded-[1.5rem] border border-white/40 bg-[linear-gradient(135deg,rgba(29,99,242,0.16),rgba(124,224,211,0.22),rgba(255,255,255,0.58))] p-4 sm:p-5 dark:border-slate-700/60 dark:bg-[linear-gradient(135deg,rgba(29,99,242,0.18),rgba(124,224,211,0.16),rgba(12,18,34,0.72))]">
                    <div className="overflow-hidden rounded-[1.35rem] border border-white/50 bg-slate-100 dark:border-slate-700/70 dark:bg-slate-900">
                        {imageReady ? (
                            <img
                                src={heroImage}
                                alt="Developer workspace demo"
                                className="h-64 w-full object-cover object-center sm:h-72"
                                onError={() => setImageReady(false)}
                                loading="lazy"
                                decoding="async"
                                fetchPriority="low"
                            />
                        ) : (
                            <div className="flex h-64 w-full flex-col justify-between bg-[linear-gradient(135deg,#0f172a,#173db8,#18a0ae)] p-6 text-white sm:h-72">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.26em] text-white/70">Demo Preview</p>
                                    <h3 className="display-font mt-3 max-w-xs text-2xl font-semibold leading-tight">
                                        Developer workspace showcase without any blank image area.
                                    </h3>
                                </div>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                                        <p className="text-xs uppercase tracking-[0.2em] text-white/70">Stack</p>
                                        <p className="mt-2 text-sm font-medium">React, HTML, Tailwind, JavaScript</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                                        <p className="text-xs uppercase tracking-[0.2em] text-white/70">Focus</p>
                                        <p className="mt-2 text-sm font-medium">Clean UI, fast pages, clear structure</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-5 flex items-center gap-3">
                        <div className="flex gap-2" aria-hidden="true">
                            <span className="h-3 w-3 rounded-full bg-rose-400" />
                            <span className="h-3 w-3 rounded-full bg-amber-400" />
                            <span className="h-3 w-3 rounded-full bg-emerald-400" />
                        </div>
                        <p className="text-xs font-medium uppercase     tracking-[0.22em] text-slate-500 dark:text-slate-300">
                            Current Focus
                        </p>
                    </div>

                    <div className="mt-5 space-y-4">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, x: 18 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.16 + index * 0.1 }}
                                className="rounded-[1.25rem] border border-white/60 bg-white/70 p-4 dark:border-slate-700/70 dark:bg-slate-950/50"
                            >
                                <div className="display-font text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                                <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-300">
                        <p>✔ Fast delivery</p>
                        <p>✔ Clean & scalable code</p>
                        <p>✔ Real-world project experience</p>
                        <p>✔ Payment integration expert</p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

function About() {
    return (
        <Section id="about" eyebrow="About" title="A Full Stack Web Developer passionate about creating secure, scalable web applications.">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
                    I’m a Full Stack Web Developer focused on creating complete web solutions, from responsive frontend interfaces to backend logic and database integration.

                    I have experience working on membership systems, payment platforms, admin dashboards, API integrations, and content-managed websites.
                    My focus is writing clean code, building secure applications, and delivering practical solutions for real business needs.

                    I work on:
                    • Frontend and backend web development
                    • Database design and optimization

                    I continuously improve my skills by building real projects and solving practical development challenges.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                    <MiniCard title="Backend Expertise" text="PHP, Laravel, backend logic, database design, and REST API development." />
                    <MiniCard title="Frontend Skills" text="HTML5, CSS3, JavaScript, jQuery, AJAX, responsive design." />
                    <MiniCard title="CMS & Tools" text="WordPress development, Elementor, payment gateways integration." />
                    <MiniCard title="Security & Performance" text="Laravel Sanctum, secure coding practices, optimized queries." />
                </div>
            </div>
        </Section>
    );
}

function Services() {
    return (
        <Section
            id="services"
            eyebrow="Services"
            title="What I can help you build"
        >
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <MiniCard title="Custom Full Stack Development" text="Full-stack web applications built for your business needs." />
                <MiniCard title="Payment Integration" text="Stripe, Razorpay, subscriptions, secure checkout systems." />
                <MiniCard title="Admin Dashboards" text="Manage users, data, and operations with clean dashboards." />
                <MiniCard title="API Development" text="REST APIs for mobile apps and integrations." />
                <MiniCard title="Bug Fixing" text="Fix issues and improve performance of existing apps." />
                <MiniCard title="Database Optimization" text="Efficient queries and scalable database design." />
            </div>
        </Section>
    );
}


function Skills() {
    return (
        <Section id="skills" eyebrow="Skills" title="Full-stack development expertise from frontend to backend technologies.">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {skills.map((skill, index) => (
                    <motion.article
                        key={skill.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.45, delay: index * 0.05 }}
                        className="section-card rounded-[1.5rem] p-5"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="display-font text-xl font-semibold text-slate-900 dark:text-white">{skill.name}</h3>
                            <span className="text-sm font-semibold text-brand-600 dark:text-brand-300">{skill.level}%</span>
                        </div>
                        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{skill.detail}</p>
                        <div className="mt-5 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.15 }}
                                className="h-full rounded-full bg-[linear-gradient(90deg,#1d63f2,#7ce0d3)]"
                            />
                        </div>
                    </motion.article>
                ))}
            </div>
        </Section>
    );
}






function Projects() {
    const sliderRef = useRef(null);

    const scrollProjects = (direction) => {
        const slider = sliderRef.current;
        if (!slider) return;

        slider.scrollBy({
            left: direction * Math.max(slider.clientWidth * 0.78, 280),
            behavior: 'smooth',
        });
    };

    return (
        <Section
            id="projects"
            eyebrow="Projects"
            title="Real-world full-stack web applications focused on solving business problems."
        >
            <div className="mb-4 flex justify-end gap-2">
                <button
                    type="button"
                    onClick={() => scrollProjects(-1)}
                    aria-label="Previous project"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 shadow-sm transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200"
                >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
                    </svg>
                </button>
                <button
                    type="button"
                    onClick={() => scrollProjects(1)}
                    aria-label="Next project"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-white shadow-sm transition hover:bg-brand-600 dark:bg-white dark:text-slate-950 dark:hover:bg-brand-200"
                >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                    </svg>
                </button>
            </div>

            <div
                ref={sliderRef}
                className="flex gap-5 overflow-x-auto scroll-smooth pb-5 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {projects.map((project, index) => (
                    <motion.article
                        key={project.title}
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: index * 0.06 }}
                        className="section-card group min-w-[88%] snap-start rounded-[1.75rem] p-5 sm:min-w-[68%] sm:p-6 lg:min-w-[48%] xl:min-w-[38%]"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                                    Featured Project
                                </p>
                                <h3 className="display-font mt-3 text-2xl font-semibold text-slate-900 dark:text-white">
                                    {project.title}
                                </h3>
                            </div>

                            <div className="shrink-0 rounded-full border border-slate-300/80 px-3 py-1 text-xs font-medium text-slate-600 transition group-hover:border-brand-400 group-hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 dark:group-hover:border-brand-400 dark:group-hover:text-brand-300">
                                Case Study
                            </div>
                        </div>

                        <ProjectPreview project={project} index={index} />

                        <p className="mt-4 line-clamp-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                            {project.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {project.stack.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full border border-slate-300/80 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600 dark:bg-white dark:text-slate-950 dark:hover:bg-brand-200"
                            >
                                Live Demo
                            </a>

                            {project.source && project.source !== '#' && (
                                <a
                                    href={project.source}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
                                >
                                    GitHub
                                </a>
                            )}
                        </div>
                    </motion.article>
                ))}
            </div>
        </Section>
    );
}

function Experience() {
    return (
        <Section id="experience" eyebrow="Experience" title="Two years of hands-on full-stack web development and project experience.">
            <div className="grid gap-5">
                {experience.map((item, index) => (
                    <motion.article
                        key={item.role}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: index * 0.08 }}
                        className="section-card rounded-[1.75rem] p-6 sm:p-8"
                    >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <p className="display-font text-2xl font-semibold text-slate-900 dark:text-white">{item.role}</p>
                                <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-300">{item.company}</p>
                            </div>
                            <div className="rounded-full border border-slate-300/80 px-4 py-2 text-sm font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
                                {item.period}
                            </div>
                        </div>
                        <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">{item.summary}</p>
                        <div className="mt-6 grid gap-3 md:grid-cols-3">
                            {item.points.map((point) => (
                                <div
                                    key={point}
                                    className="rounded-[1.25rem] border border-slate-200/80 bg-white/75 p-4 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:bg-slate-950/45 dark:text-slate-300"
                                >
                                    {point}
                                </div>
                            ))}
                        </div>
                    </motion.article>
                ))}
            </div>
        </Section>
    );
}

function Reviews() {
    const [reviews, setReviews] = useState([]);
    const [average, setAverage] = useState(0);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [message, setMessage] = useState('');
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [status, setStatus] = useState({ type: '', text: '' });

    const loadReviews = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/reviews', { headers: { Accept: 'application/json' } });
            const result = await response.json();
            if (!response.ok) throw new Error(result.message || 'Could not load reviews');
            setReviews(result.reviews || []);
            setAverage(Number(result.average || 0));
        } catch (error) {
            setReviews([]);
            setAverage(0);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReviews();
    }, []);

    useEffect(() => {
        if (!modalOpen) return;
        const handleEscape = (event) => {
            if (event.key === 'Escape') setModalOpen(false);
        };
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [modalOpen]);

    const submitReview = async (event) => {
        event.preventDefault();
        const trimmedName = name.trim();
        const trimmedMessage = message.trim();

        if (!trimmedName || !trimmedMessage || rating < 1) {
            setStatus({ type: 'error', text: 'Please add your name, rating, and review.' });
            return;
        }

        setSubmitting(true);
        setStatus({ type: '', text: '' });

        try {
            const response = await fetch('/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ name: trimmedName, role: role.trim(), rating, message: trimmedMessage }),
            });
            const result = await response.json().catch(() => null);
            if (!response.ok || result?.success !== true) {
                throw new Error(result?.message || 'Could not submit review');
            }

            const nextReviews = [result.review, ...reviews];
            setReviews(nextReviews);
            setAverage(nextReviews.reduce((sum, item) => sum + Number(item.rating), 0) / nextReviews.length);
            setName('');
            setRole('');
            setMessage('');
            setRating(0);
            setModalOpen(false);
            setStatus({ type: 'success', text: 'Thank you! Your review has been published.' });
        } catch (error) {
            setStatus({ type: 'error', text: error.message || 'Could not submit review.' });
        } finally {
            setSubmitting(false);
        }
    };

    const StarRow = ({ value = 0, interactive = false }) => (
        <div className="flex items-center gap-1" onMouseLeave={() => interactive && setHoverRating(0)}>
            {[1, 2, 3, 4, 5].map((star) => {
                const filled = star <= (interactive ? (hoverRating || rating) : value);
                return interactive ? (
                    <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        className="rounded p-0.5 transition hover:scale-110"
                        aria-label={`${star} star${star === 1 ? '' : 's'}`}
                    >
                        <svg viewBox="0 0 24 24" className={`h-7 w-7 ${filled ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'}`}>
                            <path d="M12 2.5l2.9 5.88 6.49.94-4.69 4.57 1.11 6.46L12 17.31l-5.81 3.05 1.11-6.46-4.69-4.57 6.49-.94L12 2.5z" />
                        </svg>
                    </button>
                ) : (
                    <svg key={star} viewBox="0 0 24 24" className={`h-5 w-5 ${filled ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'}`}>
                        <path d="M12 2.5l2.9 5.88 6.49.94-4.69 4.57 1.11 6.46L12 17.31l-5.81 3.05 1.11-6.46-4.69-4.57 6.49-.94L12 2.5z" />
                    </svg>
                );
            })}
        </div>
    );

    return (
        <Section id="reviews" eyebrow="Client Feedback" title="Hear from the people I've worked with.">
            <div className="section-card mb-6 grid gap-6 rounded-[1.75rem] p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600 dark:text-brand-300">Have we worked together?</p>
                    <h3 className="display-font mt-3 text-2xl font-semibold text-slate-900 dark:text-white">Share your experience</h3>
                    <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">Your feedback helps me grow and helps future clients understand my work.</p>
                </div>
                <button
                    type="button"
                    onClick={() => { setStatus({ type: '', text: '' }); setModalOpen(true); }}
                    className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600 dark:bg-white dark:text-slate-950"
                >
                    Leave a Review
                </button>
            </div>

            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <span className="display-font text-4xl font-semibold text-slate-900 dark:text-white">{average ? average.toFixed(1) : '0.0'}</span>
                    <div>
                        <StarRow value={Math.round(average)} />
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Based on {reviews.length} review{reviews.length === 1 ? '' : 's'}</p>
                    </div>
                </div>
            </div>

            {status.text && status.type === 'success' ? (
                <p className="mb-5 rounded-[1rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">{status.text}</p>
            ) : null}

            {loading ? (
                <div className="section-card rounded-[1.75rem] p-8 text-center text-slate-500">Loading reviews...</div>
            ) : reviews.length ? (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {reviews.map((item) => {
                        const initials = String(item.name).split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
                        return (
                            <motion.article
                                key={item.id}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                className="section-card flex min-h-64 flex-col rounded-[1.5rem] p-6"
                            >
                                <StarRow value={Number(item.rating)} />
                                <p className="mt-5 flex-1 text-sm leading-7 text-slate-700 dark:text-slate-300">“{item.message}”</p>
                                <div className="mt-6 flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#1d63f2,#7ce0d3)] text-sm font-bold text-white">{initials}</div>
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                                        {item.role ? <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.role}</p> : null}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            ) : (
                <div className="section-card rounded-[1.75rem] p-8 text-center text-slate-600 dark:text-slate-300">
                    No reviews yet. Be the first to share your experience.
                </div>
            )}

            <AnimatePresence>
                {modalOpen ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
                        onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 16, scale: 0.97 }}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="review-modal-title"
                            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-8"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600 dark:text-brand-300">Your Feedback</p>
                                    <h3 id="review-modal-title" className="display-font mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Leave a review</h3>
                                </div>
                                <button type="button" onClick={() => setModalOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-xl text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800" aria-label="Close review form">×</button>
                            </div>

                            <form onSubmit={submitReview} className="mt-6 grid gap-5">
                                <div>
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Rating</span>
                                    <div className="mt-2"><StarRow interactive /></div>
                                </div>
                                <FormField label="Your Name" name="review_name" placeholder="Enter your name" value={name} onChange={(event) => setName(event.target.value)} required />
                                <FormField label="Role / Company (optional)" name="review_role" placeholder="e.g. CEO, TechCorp" value={role} onChange={(event) => setRole(event.target.value)} />
                                <label className="grid gap-2">
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Review</span>
                                    <textarea rows="5" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tell me about your experience..." required maxLength="1500" className="rounded-[1.2rem] border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-brand-400 dark:border-slate-700 dark:bg-slate-950/55 dark:text-slate-100" />
                                </label>
                                {status.text && status.type === 'error' ? <p className="text-sm font-medium text-rose-600 dark:text-rose-300">{status.text}</p> : null}
                                <button type="submit" disabled={submitting} className="rounded-full bg-slate-950 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-slate-950">
                                    {submitting ? 'Submitting...' : 'Submit Review'}
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </Section>
    );
}

function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [projectType, setProjectType] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) return;

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedProjectType = projectType.trim();
        const trimmedMessage = message.trim();

        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
            setSubmitStatus({
                type: 'error',
                text: 'Please fill in your name, email, and message.'
            });
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
            setSubmitStatus({
                type: 'error',
                text: 'Please enter a valid email address.'
            });
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus({ type: '', text: '' });

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name: trimmedName,
                    email: trimmedEmail,
                    projectType: trimmedProjectType || 'Not specified',
                    message: trimmedMessage,
                }),
            });

            const result = await response.json().catch(() => null);

            if (!response.ok || result?.success !== true) {
                throw new Error(result?.message || 'Email submission failed');
            }

            setSubmitStatus({
                type: 'success',
                text: 'Message sent successfully! I will reply soon.'
            });

            setName('');
            setEmail('');
            setProjectType('');
            setMessage('');
        } catch (error) {
            console.error('Contact form submission failed:', error);
            setSubmitStatus({
                type: 'error',
                text: 'Could not send the message. Please try again later.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Section id="contact" eyebrow="Contact" title="Ready to discuss your next web development project.">
            <div className="section-card rounded-[1.75rem] p-6">

                <form
                    className="grid gap-4"
                    onSubmit={handleSubmit}
                >
                    <FormField
                        label="Your Name"
                        name="name"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <FormField
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <FormField
                        label="Project Type"
                        name="project_type"
                        placeholder="Web app, dashboard..."
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                    />

                    <label className="grid gap-2">
                        <span className="text-sm font-semibold">Message</span>
                        <textarea
                            rows="5"
                            name="message"
                            placeholder="Tell me about your idea..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                            className="rounded-[1.2rem] border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-brand-400 dark:border-slate-700 dark:bg-slate-950/55 dark:text-slate-100"
                        />
                    </label>

                    {submitStatus.text ? (
                        <p
                            className={`text-sm font-medium ${submitStatus.type === 'success'
                                ? 'text-emerald-600 dark:text-emerald-300'
                                : 'text-rose-600 dark:text-rose-300'
                                }`}
                        >
                            {submitStatus.text}
                        </p>
                    ) : null}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="rounded-full bg-black py-3 text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>

                </form>
                <p className="text-xs text-slate-500 mt-2">
                    I usually respond within 24 hours.
                </p>
            </div>
        </Section>
    );
}



function Footer({ year }) {
    return (
        <footer className="container-shell relative z-10 border-t border-slate-200/70 py-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p>&copy; {year} Monu Kumar. Built with Laravel & React.</p>
                <div className="flex gap-4">
                    <a href="https://github.com/mlkmonu" className="transition hover:text-brand-500 dark:hover:text-brand-300">
                        GitHub
                    </a>

            <a 
  href="https://www.linkedin.com/in/monu-kumar-a31b6982" 
  target="_blank"
  rel="noopener noreferrer"
  className="transition hover:text-brand-500 dark:hover:text-brand-300"
>
  LinkedIn
</a>

                    
                                        <a 
  href="mailto:monumlk01@gmail.com" 
  className="transition hover:text-brand-500 dark:hover:text-brand-300"
>
  Email
</a>
                </div>
            </div>
        </footer>
    );
}

function Section({ id, eyebrow, title, children }) {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55 }}
            className="mt-18 scroll-mt-28 pt-18"
        >
            <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{eyebrow}</p>
                <h2 className="display-font mt-3 max-w-3xl text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-white">
                    {title}
                </h2>
            </div>
            {children}
        </motion.section>
    );
}

function MiniCard({ title, text }) {
    return (
        <div className="section-card rounded-[1.35rem] p-5">
            <h3 className="display-font text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{text}</p>
        </div>
    );
}

function FormField({ label, name, type = 'text', placeholder, value, onChange, required = false }) {
    return (
        <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
            <input
                type={type}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className="rounded-[1.2rem] border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-brand-400 dark:border-slate-700 dark:bg-slate-950/55 dark:text-slate-100"
            />
        </label>
    );
}

function BackgroundGlow() {
    return (
        <AnimatePresence>
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{ x: [0, 30, 0], y: [0, 24, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute left-[-8rem] top-12 h-64 w-64 rounded-full bg-brand-300/20 blur-3xl dark:bg-brand-500/15"
                />
                <motion.div
                    animate={{ x: [0, -28, 0], y: [0, -20, 0] }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute right-[-4rem] top-80 h-72 w-72 rounded-full bg-teal-300/20 blur-3xl dark:bg-teal-300/12"
                />
            </div>
        </AnimatePresence>
    );
}

function ProjectPreview({ project, index }) {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="group/preview mt-5 block overflow-hidden rounded-[1.35rem] border border-slate-200/80 bg-slate-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700/80 dark:bg-slate-950"
            aria-label={`Open ${project.title} live website`}
        >
            <div className="flex h-9 items-center gap-1.5 border-b border-slate-200/80 bg-white/90 px-3 dark:border-slate-700/80 dark:bg-slate-900">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <div className="ml-2 h-4 max-w-[75%] flex-1 rounded-full bg-slate-100 px-2 dark:bg-slate-800" />
            </div>

            <div className="relative aspect-[16/9] overflow-hidden bg-slate-200 dark:bg-slate-900">
                {!imageFailed ? (
                    <img
                        src={project.image}
                        alt={`${project.title} website preview`}
                        loading="lazy"
                        onError={() => setImageFailed(true)}
                        className="h-full w-full object-cover object-top transition duration-500 group-hover/preview:scale-[1.025]"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#0f172a,#1d4ed8,#18a0ae)]">
                        <div className="mx-6 max-w-sm text-center">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl font-bold text-white">
                                {String(index + 1).padStart(2, '0')}
                            </div>
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">Live Project</p>
                            <p className="mt-2 text-lg font-semibold text-white">{project.title}</p>
                        </div>
                    </div>
                )}

                <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-slate-950/25 via-transparent to-transparent p-3 opacity-0 transition group-hover/preview:opacity-100">
                    <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-lg">
                        View website
                    </span>
                </div>
            </div>
        </a>
    );
}

function BlogPage({ pageHash }) {
    const [posts, setPosts] = useState([]);
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const slug = pageHash.startsWith('#blog/') ? pageHash.slice(6) : '';

        setLoading(true);
        setPost(null);

        const url = slug
            ? `/api/blog?slug=${encodeURIComponent(slug)}`
            : '/api/blog';

        fetch(url, { headers: { Accept: 'application/json' } })
            .then((response) => response.json())
            .then((result) => {
                if (slug) setPost(result.post || null);
                else setPosts(result.posts || []);
            })
            .catch(() => {
                if (slug) setPost(null);
                else setPosts([]);
            })
            .finally(() => setLoading(false));
    }, [pageHash]);

    if (loading) {
        return <div className="section-card rounded-[1.75rem] p-8 text-center text-slate-500">Loading blog...</div>;
    }

    if (post) {
        return (
            <article className="section-card mx-auto max-w-4xl rounded-[1.75rem] p-6 sm:p-10">
                <button
                    type="button"
                    onClick={() => { window.location.hash = 'blog'; }}
                    className="mb-6 text-sm font-semibold text-brand-600 dark:text-brand-300"
                >
                    ← Back to Blog
                </button>
                {post.featured_image ? (
                    <img src={post.featured_image} alt={post.title} className="mb-7 aspect-[16/8] w-full rounded-[1.25rem] object-cover" />
                ) : null}
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600 dark:text-brand-300">{post.category}</p>
                <h1 className="display-font mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-white">{post.title}</h1>
                {post.published_at ? (
                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                        {new Date(post.published_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                ) : null}
                <div className="mt-8 whitespace-pre-wrap text-sm leading-8 text-slate-700 sm:text-base dark:text-slate-300">
                    {post.content}
                </div>
            </article>
        );
    }

    if (pageHash.startsWith('#blog/')) {
        return (
            <div className="section-card rounded-[1.75rem] p-8 text-center">
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Post not found</h1>
                <a href="#blog" className="mt-5 inline-block text-sm font-semibold text-brand-600">View all posts</a>
            </div>
        );
    }

    return (
        <section>
            <div className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-600 dark:text-brand-300">Blog</p>
                <h1 className="display-font mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-white">Latest insights & articles</h1>
            </div>

            {posts.length ? (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((item) => (
                        <motion.article key={item.id} whileHover={{ y: -5 }} className="section-card overflow-hidden rounded-[1.5rem]">
                            {item.featured_image ? (
                                <img src={item.featured_image} alt={item.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                            ) : (
                                <div className="aspect-[16/10] bg-[linear-gradient(135deg,#172554,#2563eb,#14b8a6)]" />
                            )}
                            <div className="p-5">
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">{item.category}</p>
                                <h2 className="display-font mt-3 text-xl font-semibold text-slate-900 dark:text-white">{item.title}</h2>
                                {item.excerpt ? <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.excerpt}</p> : null}
                                <a href={`#blog/${item.slug}`} className="mt-5 inline-block text-sm font-semibold text-brand-600 dark:text-brand-300">Read article →</a>
                            </div>
                        </motion.article>
                    ))}
                </div>
            ) : (
                <div className="section-card rounded-[1.75rem] p-8 text-center text-slate-600 dark:text-slate-300">
                    No published posts yet.
                </div>
            )}
        </section>
    );
}

function BlogAdmin() {
    const [password, setPassword] = useState('');
    const [token, setToken] = useState(() => window.localStorage.getItem('blog-admin-token') || '');
    const [posts, setPosts] = useState([]);
    const [status, setStatus] = useState({ type: '', text: '' });
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({
        title: '', slug: '', excerpt: '', content: '', featuredImage: '', category: 'General', status: 'draft',
    });

    const loadPosts = async (activeToken = token) => {
        if (!activeToken) return;
        const response = await fetch('/api/blog?admin=true', {
            headers: { Authorization: `Bearer ${activeToken}` },
        });
        const result = await response.json();
        if (response.ok) setPosts(result.posts || []);
    };

    useEffect(() => {
        if (token) loadPosts(token);
    }, []);

    const login = async (event) => {
        event.preventEvent?.();
        event.preventDefault();

        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password }),
        });
        const result = await response.json();

        if (!response.ok) {
            setStatus({ type: 'error', text: result.message || 'Login failed' });
            return;
        }

        window.localStorage.setItem('blog-admin-token', result.token);
        setToken(result.token);
        setPassword('');
        setStatus({ type: 'success', text: 'Login successful.' });
        loadPosts(result.token);
    };

    const savePost = async (event) => {
        event.preventDefault();

        const method = editingId ? 'PUT' : 'POST';
        const response = await fetch('/api/blog', {
            method,
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ ...form, id: editingId }),
        });
        const result = await response.json();

        if (!response.ok) {
            setStatus({ type: 'error', text: result.message || 'Could not save post.' });
            return;
        }

        setStatus({ type: 'success', text: form.status === 'published' ? 'Post published.' : 'Draft saved.' });
        setEditingId(null);
        setForm({ title: '', slug: '', excerpt: '', content: '', featuredImage: '', category: 'General', status: 'draft' });
        loadPosts(token);
    };

    const editPost = (item) => {
        setEditingId(item.id);
        setForm({
            title: item.title || '',
            slug: item.slug || '',
            excerpt: item.excerpt || '',
            content: item.content || '',
            featuredImage: item.featured_image || '',
            category: item.category || 'General',
            status: item.status || 'draft',
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const deletePost = async (id) => {
        if (!window.confirm('Delete this blog post permanently?')) return;

        const response = await fetch(`/api/blog?id=${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` },
        });
        if (response.ok) {
            setStatus({ type: 'success', text: 'Post deleted.' });
            loadPosts(token);
        } else {
            setStatus({ type: 'error', text: 'Could not delete post.' });
        }
    };

    if (!token) {
        return (
            <div className="mx-auto max-w-md">
                <form onSubmit={login} className="section-card rounded-[1.75rem] p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600">Admin</p>
                    <h1 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">Blog login</h1>
                    <label className="mt-6 grid gap-2">
                        <span className="text-sm font-semibold">Password</span>
                        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required className="rounded-[1rem] border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-950" />
                    </label>
                    {status.text ? <p className={`mt-4 text-sm ${status.type === 'success' ? 'text-emerald-600' : 'text-rose-600'}`}>{status.text}</p> : null}
                    <button type="submit" className="mt-5 w-full rounded-full bg-slate-950 py-3 font-semibold text-white dark:bg-white dark:text-slate-950">Login</button>
                </form>
            </div>
        );
    }

    return (
        <section>
            <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600">Admin</p>
                    <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Blog Manager</h1>
                </div>
                <button type="button" onClick={() => { window.localStorage.removeItem('blog-admin-token'); setToken(''); }} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold dark:border-slate-700">Logout</button>
            </div>

            <form onSubmit={savePost} className="section-card mb-8 grid gap-4 rounded-[1.75rem] p-6">
                <div className="grid gap-4 md:grid-cols-2">
                    <label className="grid gap-2"><span className="text-sm font-semibold">Post title</span><input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required className="rounded-[1rem] border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-950" /></label>
                    <label className="grid gap-2"><span className="text-sm font-semibold">Slug</span><input value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value })} placeholder="auto-generated" className="rounded-[1rem] border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-950" /></label>
                    <label className="grid gap-2"><span className="text-sm font-semibold">Category</span><input value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="rounded-[1rem] border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-950" /></label>
                    <label className="grid gap-2"><span className="text-sm font-semibold">Status</span><select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="rounded-[1rem] border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-950"><option value="draft">Draft</option><option value="published">Published</option></select></label>
                </div>
                <label className="grid gap-2"><span className="text-sm font-semibold">Featured image URL</span><input type="url" value={form.featuredImage} onChange={(event) => setForm({ ...form, featuredImage: event.target.value })} placeholder="https://example.com/image.jpg" className="rounded-[1rem] border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-950" /></label>
                <label className="grid gap-2"><span className="text-sm font-semibold">Short description</span><textarea rows="3" value={form.excerpt} onChange={(event) => setForm({ ...form, excerpt: event.target.value })} className="rounded-[1rem] border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-950" /></label>
                <label className="grid gap-2"><span className="text-sm font-semibold">Post content</span><textarea rows="12" value={form.content} onChange={(event) => setForm({ ...form, content: event.target.value })} required className="rounded-[1rem] border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-950" /></label>
                {status.text ? <p className={`text-sm ${status.type === 'success' ? 'text-emerald-600' : 'text-rose-600'}`}>{status.text}</p> : null}
                <div className="flex gap-3"><button type="submit" className="rounded-full bg-slate-950 px-5 py-3 font-semibold text-white dark:bg-white dark:text-slate-950">{editingId ? 'Update Post' : 'Save Post'}</button>{editingId ? <button type="button" onClick={() => { setEditingId(null); setForm({ title: '', slug: '', excerpt: '', content: '', featuredImage: '', category: 'General', status: 'draft' }); }} className="rounded-full border border-slate-300 px-5 py-3 font-semibold dark:border-slate-700">Cancel</button> : null}</div>
            </form>

            <div className="grid gap-4">
                {posts.map((item) => (
                    <article key={item.id} className="section-card flex flex-col gap-4 rounded-[1.25rem] p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div><p className="font-semibold text-slate-900 dark:text-white">{item.title}</p><p className="mt-1 text-xs text-slate-500">{item.status} • {item.category}</p></div>
                        <div className="flex gap-2"><button type="button" onClick={() => editPost(item)} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold dark:border-slate-700">Edit</button><button type="button" onClick={() => deletePost(item.id)} className="rounded-full border border-rose-300 px-4 py-2 text-sm font-semibold text-rose-600">Delete</button></div>
                    </article>
                ))}
            </div>
        </section>
    );
}

function FloatingActionSidebar() {
    return (
        <aside
            aria-label="WhatsApp contact"
            className="fixed bottom-5 right-4 z-40 sm:right-5"
        >
            <a
                href="https://wa.me/919592667091?text=Hello%20Monu%2C%20I%20visited%20your%20portfolio%20and%20want%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.35)] transition hover:scale-105 hover:bg-[#1fb85a] sm:h-16 sm:w-16"
                aria-label="Chat on WhatsApp"
            >
                <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 fill-current sm:h-8 sm:w-8">
                    <path d="M19.11 17.205c-.271-.136-1.597-.787-1.844-.878-.248-.09-.429-.136-.609.136-.18.271-.698.878-.856 1.058-.158.18-.316.203-.587.068-.271-.136-1.145-.422-2.181-1.345-.806-.719-1.351-1.608-1.509-1.879-.158-.271-.017-.418.119-.553.122-.121.271-.316.406-.474.136-.158.181-.271.271-.452.09-.181.045-.339-.023-.474-.068-.136-.609-1.468-.834-2.01-.219-.528-.443-.456-.609-.465l-.519-.009c-.181 0-.474.068-.722.339-.248.271-.947.926-.947 2.258 0 1.332.969 2.619 1.104 2.8.136.181 1.906 2.91 4.617 4.079.645.278 1.148.444 1.54.568.647.206 1.236.177 1.702.107.519-.077 1.597-.653 1.822-1.284.226-.632.226-1.174.158-1.287-.068-.113-.248-.181-.519-.316z" />
                    <path d="M16.002 3C8.831 3 3 8.831 3 16.002c0 2.43.693 4.695 1.89 6.617L3.21 29l6.521-1.652A12.948 12.948 0 0016.002 29C23.173 29 29 23.173 29 16.002S23.173 3 16.002 3zm0 23.68a10.62 10.62 0 01-5.414-1.483l-.388-.231-3.871.981 1.033-3.774-.252-.388A10.65 10.65 0 015.32 16.002c0-5.885 4.797-10.682 10.682-10.682S26.68 10.117 26.68 16.002 21.887 26.68 16.002 26.68z" />
                </svg>
            </a>
        </aside>
    );
}

const rootElement = document.getElementById('app');

if (rootElement) {
    createRoot(rootElement).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>,
    );
}
