'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../../../context/CartContext';

const programInfo = {
    id: 'resume-building-101',
    title: 'Resume Building 101',
    price: '$200',
    priceValue: 200,
    tagline: 'The Complete Career Transformation Package',
    description: 'Resume Building 101 is the most comprehensive mentorship program offered, designed for nurses who are serious about making a successful transition to remote work. This all-inclusive package provides everything you need: one-on-one guidance, access to all templates, and personalized feedback.',
    detailedDescription: 'This premium program is ideal for nurses who want hands-on, personalized assistance throughout their entire job search journey. From crafting the perfect resume to preparing for interviews, you will receive expert guidance every step of the way. This is not just a template or video course - it is a complete career transformation partnership.',
    features: [
        {
            title: 'One-on-one resume building guidance sessions',
            description: 'Work directly with an experienced mentor to build your resume from the ground up.'
        },
        {
            title: 'Access to ALL resume templates',
            description: 'Gain complete access to the entire library of professionally designed resume templates.'
        },
        {
            title: 'Personalized resume review and feedback',
            description: 'Receive detailed, line-by-line feedback on your resume.'
        },
        {
            title: 'Cover letter template included',
            description: 'A professionally crafted cover letter template is included.'
        }
    ],
    benefits: [
        'Complete, hands-on support throughout your job search',
        'Access to the full library of premium templates',
        'Personalized guidance tailored to your unique background',
        'Expert feedback to ensure your resume stands out',
        'Comprehensive preparation for your remote nursing career'
    ]
};

export default function ResumeBuilding101Page() {
    const { addToCart, isInCart } = useCart();
    const inCart = isInCart(programInfo.id);

    const handleAddToCart = () => {
        addToCart({
            id: programInfo.id,
            title: programInfo.title,
            price: programInfo.price,
            priceValue: programInfo.priceValue,
        });
    };

    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-lg min-h-[300px] sm:min-h-[350px] flex items-center">
                <Image
                    src="/images/nurse-banner.jpeg"
                    alt="Resume Building 101 program background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/75 to-blue-900/60" />
                <div className="relative z-10 p-8 sm:p-12 lg:p-16 text-center w-full">
                    <p className="text-primary font-semibold mb-2">{programInfo.tagline}</p>
                    <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-white">
                        {programInfo.title}
                    </h1>
                    <div className="inline-flex items-center bg-primary text-blue-900 font-bold text-3xl px-8 py-4 rounded-lg">
                        {programInfo.price}
                    </div>
                </div>
            </section>

            {/* Overview Section */}
            <section className="grid gap-8 lg:grid-cols-2">
                <div className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Program Overview</h2>
                    <p className="text-white/90 leading-relaxed mb-6">
                        {programInfo.description}
                    </p>
                    <p className="text-white/90 leading-relaxed">
                        {programInfo.detailedDescription}
                    </p>
                </div>

                <div className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Why Choose This Program?</h2>
                    <ul className="space-y-4">
                        {programInfo.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-primary flex-shrink-0 mt-0.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-white/90">{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* What's Included Section */}
            <section>
                <h2 className="text-2xl font-bold text-white mb-8 text-center">What&apos;s Included</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {programInfo.features.map((feature, index) => (
                        <div key={index} className="rounded-lg bg-gradient-to-br from-secondary/30 to-blue-800/50 p-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-primary">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                                    <p className="text-white/80 text-sm">{feature.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Add to Cart Section */}
            <section className="text-center space-y-4 py-8 bg-gradient-to-br from-blue-800/30 to-blue-900/50 rounded-lg">
                <h2 className="text-2xl font-bold text-white mb-4">Ready for Complete Career Transformation?</h2>
                <p className="text-white/80 mb-6 max-w-xl mx-auto">
                    Take the comprehensive approach to launching your remote nursing career with full support and guidance.
                </p>
                <div className="text-4xl font-bold text-primary mb-6">{programInfo.price}</div>
                <button
                    onClick={handleAddToCart}
                    disabled={inCart}
                    className={`btn text-lg px-8 py-4 ${inCart ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                    {inCart ? 'Added to Cart' : 'Add to Cart'}
                </button>
                <div className="mt-4">
                    <Link href="/cart" className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                        </svg>
                        View Cart
                    </Link>
                </div>
            </section>

            {/* Join the Community Section */}
            <section className="text-center py-8 px-4 border-t border-primary/20">
                <div className="max-w-3xl mx-auto">
                    <h3 className="text-lg font-medium text-white/70 mb-6">
                        Join the Community
                    </h3>
                    <p className="text-sm text-white/60 mb-8">
                        Get updated on special promotions, exclusive offers, and free resources
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                        <div className="inline-block bg-gradient-to-r from-secondary/40 to-blue-800/60 rounded-full px-6 py-3 border border-primary/30 hover:border-primary/50 transition-colors">
                            <p className="text-sm text-white/90">
                                <span className="text-primary font-semibold">Special Promotion:</span> Interview Skills 101 + Resume Building 101 Combined Package
                            </p>
                        </div>
                        <div className="inline-block bg-gradient-to-r from-secondary/40 to-blue-800/60 rounded-full px-6 py-3 border border-primary/30 hover:border-primary/50 transition-colors">
                            <p className="text-sm text-white/90">
                                <span className="text-primary font-semibold">Free Webinars:</span> Different ways to increase your income from home
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-primary text-sm hover:text-primary/80 transition-colors underline decoration-primary/30 hover:decoration-primary/60"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-4 h-4"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                            />
                        </svg>
                        Join the Community - Stay Updated on Promotions & Free Webinars
                    </Link>
                </div>
            </section>

            {/* Back Links */}
            <section className="text-center space-x-4">
                <Link href="/mentorship-programs" className="text-primary hover:text-primary/80 transition-colors">
                    &larr; Back to Mentorship Programs
                </Link>
                <span className="text-white/40">|</span>
                <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
                    Home
                </Link>
            </section>
        </div>
    );
}
