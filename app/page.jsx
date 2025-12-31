import Image from 'next/image';
import Link from 'next/link';
import { MenuButton } from '../components/menu-button';

export default function Page() {
    return (
        <div className="flex flex-col gap-0">
            {/* Hero Banner Section - Kept as is */}
            <section id="home-banner" className="relative overflow-hidden rounded-lg">
                {/* Banner with background image */}
                <div className="relative min-h-[400px] sm:min-h-[500px] flex items-center">
                    {/* Background image */}
                    <Image
                        src="/images/nurse-banner.jpeg"
                        alt="Remote nursing professional"
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* Gradient overlay from deep blue to semi-transparent */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/80 to-blue-900/40" />

                    {/* Banner content */}
                    <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl">
                        {/* Menu Button with Dropdown */}
                        <div className="mb-8">
                            <MenuButton />
                        </div>

                        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-white">
                            Remote Nursing Made Simple
                        </h1>
                        <p className="text-xl sm:text-2xl text-primary font-semibold">
                            Created By a Nurse for Nurses
                        </p>
                    </div>
                </div>
            </section>

            {/* First Content Section - The Hook */}
            <section className="relative py-20 px-8 sm:px-12 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Decorative top element */}
                    <div className="flex justify-center mb-8">
                        <div className="w-16 h-1 bg-primary rounded-full" />
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
                        Ready to Start Your <span className="text-primary">Remote Nursing</span> Career?
                    </h2>

                    <p className="text-xl sm:text-2xl text-white/90 leading-relaxed mb-8 max-w-3xl mx-auto">
                        Transitioning from bedside to remote can have its challenges.
                        <span className="text-primary font-semibold"> I am here to help make this journey less complicated.</span>
                    </p>

                    {/* Decorative divider */}
                    <div className="flex items-center justify-center gap-4 mt-12">
                        <div className="w-12 h-[2px] bg-primary/50" />
                        <div className="w-3 h-3 rounded-full bg-primary" />
                        <div className="w-12 h-[2px] bg-primary/50" />
                    </div>
                </div>
            </section>

            {/* Second Content Section - Value Proposition Cards */}
            <section className="relative py-20 px-8 sm:px-12 bg-gradient-to-b from-blue-900 to-secondary/30">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                            What&apos;s Offered
                        </h2>
                        <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Resume Templates Card */}
                        <div className="group relative bg-gradient-to-br from-blue-800/80 to-blue-900/90 rounded-2xl p-8 sm:p-10 border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10">
                            {/* Icon */}
                            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                </svg>
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-4">Resume Templates</h3>
                            <p className="text-white/80 text-lg leading-relaxed mb-6">
                                Professionally designed resume templates crafted specifically for remote nursing positions. Stand out from the crowd with formats that highlight your skills.
                            </p>

                            <Link href="/resume-templates" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300 no-underline">
                                Browse Templates
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </Link>

                            {/* Corner accent */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full" />
                        </div>

                        {/* Mentorship Card */}
                        <div className="group relative bg-gradient-to-br from-secondary/60 to-blue-800/90 rounded-2xl p-8 sm:p-10 border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10">
                            {/* Icon */}
                            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                                </svg>
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-4">Mentorship Programs</h3>
                            <p className="text-white/80 text-lg leading-relaxed mb-6">
                                Step-by-step guidance to help you navigate the transition to remote nursing. Get personalized support and gain traction in landing interviews.
                            </p>

                            <Link href="/mentorship-programs" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300 no-underline">
                                View Programs
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </Link>

                            {/* Corner accent */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Third Content Section - Social Proof / CTA */}
            <section className="relative py-20 px-8 sm:px-12 bg-gradient-to-b from-secondary/30 via-blue-800 to-blue-900 overflow-hidden">
                {/* Background decorative elements */}
                <div className="absolute top-10 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-10 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />

                <div className="relative max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8">
                        Join the Growing Community
                    </h2>

                    <p className="text-xl sm:text-2xl text-white/90 leading-relaxed mb-12 max-w-3xl mx-auto">
                        Nurses everywhere are successfully transitioning to remote work.
                        With the right tools and guidance, you can build a fulfilling career
                        <span className="text-primary font-semibold"> from the comfort of your home.</span>
                    </p>

                    {/* Benefits list */}
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-12">
                        <div className="flex items-center gap-3 text-white/90">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-primary">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                            </div>
                            <span className="font-medium">Work From Home</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/90">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-primary">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                            </div>
                            <span className="font-medium">No More Burn Out</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/90">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-primary">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                            </div>
                            <span className="font-medium">Better Work-Life Balance</span>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <Link
                        href="/resume-templates"
                        className="btn btn-lg inline-flex items-center gap-3 text-lg px-10 py-4 rounded-xl shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 no-underline"
                    >
                        Get Started Today
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                    </Link>

                    {/* Connect with Me Link */}
                    <div className="mt-8">
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors underline decoration-primary/30 hover:decoration-primary/60"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-5 h-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                />
                            </svg>
                            Connect With Me
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
