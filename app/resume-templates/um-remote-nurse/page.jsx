'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../../context/CartContext';

const templateInfo = {
    id: 'um-remote-nurse',
    title: 'UM Remote Nurse Resume Template',
    price: '$40',
    priceValue: 40,
    description: 'Specifically designed for Utilization Management nurses. Emphasizes case review, clinical decision-making, and healthcare coordination skills.',
    features: [
        'Tailored sections for UM-specific competencies and experience',
        'Highlights clinical criteria application and decision-making skills',
        'Showcases experience with insurance processes and authorizations',
        'Emphasizes analytical abilities and attention to detail',
        'Sections for certifications like CCM, ACM, or CPHM',
        'Keywords optimized for UM and case management job postings',
    ],
    includes: [
        'Editable Word document template',
        'Instantly available',
        'Sent via email after your purchase is completed',
        'Quick guide with download and editing instructions',
    ],
};

export default function UMRemoteNurseResumePage() {
    const { addToCart, isInCart } = useCart();
    const inCart = isInCart(templateInfo.id);

    const handleAddToCart = () => {
        addToCart({
            id: templateInfo.id,
            title: templateInfo.title,
            price: templateInfo.price,
            priceValue: templateInfo.priceValue,
        });
    };

    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-lg min-h-[250px] sm:min-h-[300px] flex items-center">
                <Image
                    src="/images/resume-banner.jpeg"
                    alt="Resume templates background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/75 to-blue-900/60" />
                <div className="relative z-10 p-8 sm:p-12 lg:p-16 text-center w-full">
                    <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-white">
                        {templateInfo.title}
                    </h1>
                    <div className="inline-flex items-center bg-primary text-blue-900 font-bold text-2xl px-6 py-3 rounded-lg">
                        {templateInfo.price}
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="grid gap-8 lg:grid-cols-2">
                {/* Description */}
                <div className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">About This Template</h2>
                    <p className="text-white/90 leading-relaxed mb-8">
                        {templateInfo.description}
                    </p>
                    <p className="text-white/90 leading-relaxed">
                        Utilization Management is a specialized field that requires a unique combination of clinical knowledge and administrative expertise. This template is designed to highlight your ability to evaluate medical necessity, apply clinical criteria like InterQual or Milliman, and communicate effectively with healthcare providers and insurance representatives. Stand out from other applicants with a resume that speaks directly to what UM employers are looking for.
                    </p>
                </div>

                {/* Features */}
                <div className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
                    <ul className="space-y-4">
                        {templateInfo.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-primary flex-shrink-0 mt-0.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-white/90">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* What's Included */}
            <section className="rounded-lg bg-gradient-to-br from-secondary/30 to-blue-800/50 p-8">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">What&apos;s Included</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {templateInfo.includes.map((item, index) => (
                        <div key={index} className="bg-blue-900/40 rounded-lg p-4 text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-primary mx-auto mb-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                            </svg>
                            <p className="text-white/90 text-sm">{item}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Add to Cart Section */}
            <section className="text-center">
                <button
                    onClick={handleAddToCart}
                    disabled={inCart}
                    className={`btn text-lg px-8 py-4 ${inCart ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                    {inCart ? 'Added to Cart' : 'Add to Cart'}
                </button>
            </section>

            {/* Back Link */}
            <section className="text-center">
                <Link href="/resume-templates" className="text-primary hover:text-primary/80 transition-colors">
                    &larr; Back to All Templates
                </Link>
            </section>
        </div>
    );
}
