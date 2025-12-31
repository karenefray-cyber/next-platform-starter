import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
    title: 'Resume Templates | Remote Nursing Made Simple'
};

const resumeTemplates = [
    {
        id: 'general-nurse',
        title: 'General Nurse Resume',
        description: 'A versatile resume template suitable for various nursing roles. Adaptable format that showcases your nursing background and accomplishments.',
        price: '$20',
        priceValue: 20,
        featured: false,
    },
    {
        id: 'remote-nurse',
        title: 'Remote Nurse Resume Template',
        description: 'Perfect for nurses transitioning to remote work. This template highlights your clinical experience while showcasing skills relevant to remote nursing positions.',
        price: '$30',
        priceValue: 30,
        featured: true,
    },
    {
        id: 'um-remote-nurse',
        title: 'UM Remote Nurse Resume Template',
        description: 'Specifically designed for Utilization Management nurses. Emphasizes case review, clinical decision-making, and healthcare coordination skills.',
        price: '$40',
        priceValue: 40,
        featured: false,
    },
];

export default function ResumeTemplatesPage() {
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Hero Section with Banner Image */}
            <section className="relative overflow-hidden rounded-lg min-h-[300px] sm:min-h-[350px] flex items-center">
                {/* Background image */}
                <Image
                    src="/images/resume-banner.jpeg"
                    alt="Resume templates background"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/75 to-blue-900/60" />

                {/* Banner content */}
                <div className="relative z-10 p-8 sm:p-12 lg:p-16 text-center w-full">
                    <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-white">
                        Resume Templates
                    </h1>
                    <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                        Choose from my personally designed resume templates, created specifically for nurses pursuing remote careers and even nurses looking to jump start their bedside career.
                    </p>
                </div>
            </section>

            {/* Resume Templates Grid */}
            <section className="grid gap-8 md:grid-cols-3 items-start">
                {resumeTemplates.map((template) => (
                    <div
                        key={template.id}
                        className={`relative flex flex-col rounded-lg p-6 sm:p-8 ${
                            template.featured
                                ? 'bg-gradient-to-br from-primary/30 via-blue-800/60 to-blue-900/80 border-2 border-primary shadow-xl shadow-primary/20 scale-105 md:scale-110 z-10'
                                : 'bg-gradient-to-br from-blue-800/40 to-blue-900/60'
                        }`}
                    >
                        {/* Most Commonly Purchased Badge */}
                        {template.featured && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                <div className="bg-primary text-blue-900 font-bold text-sm px-4 py-2 rounded-full shadow-lg whitespace-nowrap">
                                    Most Commonly Purchased
                                </div>
                            </div>
                        )}

                        {/* Price Tag */}
                        <div className={`mb-4 flex justify-center ${template.featured ? 'mt-4' : ''}`}>
                            <div className="relative inline-flex items-center">
                                <div className={`font-bold text-lg px-4 py-2 rounded-l-md ${
                                    template.featured
                                        ? 'bg-primary text-blue-900 text-xl px-6 py-3'
                                        : 'bg-primary text-blue-900'
                                }`}>
                                    {template.price}
                                </div>
                                <div className={`w-0 h-0 border-t-transparent border-b-transparent border-l-primary ${
                                    template.featured
                                        ? 'border-t-[22px] border-b-[22px] border-l-[14px]'
                                        : 'border-t-[18px] border-b-[18px] border-l-[12px]'
                                }`}></div>
                            </div>
                        </div>

                        {/* Icon */}
                        <div className={`mb-6 bg-primary/20 rounded-xl flex items-center justify-center ${
                            template.featured ? 'w-20 h-20' : 'w-16 h-16'
                        }`}>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className={`text-primary ${template.featured ? 'w-10 h-10' : 'w-8 h-8'}`}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                                />
                            </svg>
                        </div>

                        {/* Title */}
                        <h2 className={`font-bold text-white mb-4 ${template.featured ? 'text-2xl' : 'text-xl'}`}>{template.title}</h2>

                        {/* Description */}
                        <p className={`text-white/80 mb-6 flex-grow ${template.featured ? 'text-lg' : ''}`}>{template.description}</p>

                        {/* Learn More Button */}
                        <Link href={`/resume-templates/${template.id}`} className={`btn text-center ${template.featured ? 'text-lg py-3' : ''}`}>
                            Learn More
                        </Link>
                    </div>
                ))}
            </section>

            {/* Back to Home Link */}
            <section className="text-center">
                <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
                    &larr; Back to Home
                </Link>
            </section>
        </div>
    );
}
