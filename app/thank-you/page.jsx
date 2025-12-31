import Link from 'next/link';

export const metadata = {
    title: 'Thank You for Your Purchase | Remote Nursing Made Simple'
};

export default function ThankYouPage() {
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Hero Section */}
            <section className="text-center">
                <div className="rounded-lg bg-gradient-to-br from-secondary/30 to-blue-800/50 p-8 sm:p-12 lg:p-16">
                    {/* Success Icon */}
                    <div className="mb-8">
                        <div className="w-24 h-24 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-14 h-14 text-primary"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-white mb-6">
                        Thank You for Your Purchase!
                    </h1>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto">
                        Your order has been successfully processed. You&apos;re one step closer to your remote nursing career!
                    </p>
                </div>
            </section>

            {/* Email Instructions Section */}
            <section className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8 sm:p-12">
                <div className="text-center max-w-3xl mx-auto">
                    <div className="mb-6">
                        <div className="w-16 h-16 mx-auto bg-blue-700/50 rounded-full flex items-center justify-center mb-4">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-8 h-8 text-primary"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                />
                            </svg>
                        </div>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                        Check Your Email for Instructions
                    </h2>
                    <p className="text-lg text-white/90 mb-6">
                        We&apos;ve sent your download instructions and access details to your email address.
                    </p>

                    <div className="bg-blue-900/50 border border-primary/30 rounded-lg p-6 mb-6">
                        <div className="flex items-start gap-4">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-6 h-6 text-primary flex-shrink-0 mt-1"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                                />
                            </svg>
                            <div className="text-left">
                                <p className="text-white font-semibold mb-2">
                                    Don&apos;t see the email?
                                </p>
                                <p className="text-white/80">
                                    Please check your <span className="text-primary font-semibold">spam or junk folder</span> just in case. Sometimes emails end up there by mistake!
                                </p>
                            </div>
                        </div>
                    </div>

                    <p className="text-white/70 text-sm">
                        If you still don&apos;t receive your email within 15 minutes, please contact us at our support page.
                    </p>
                </div>
            </section>

            {/* Join the Community Section - BIGGER & More Prominent */}
            <section className="rounded-lg bg-gradient-to-br from-primary/20 via-blue-800/60 to-blue-900/80 p-8 sm:p-12 lg:p-16 border-2 border-primary/40">
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Join the Community!
                    </h2>
                    <p className="text-xl sm:text-2xl text-white/90 mb-8">
                        Connect with fellow nurses on their journey to remote work success. Get exclusive tips, promotions, and free webinars!
                    </p>

                    {/* Community Link - Large & Prominent */}
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-4 bg-primary hover:bg-primary/90 text-blue-900 font-bold text-xl sm:text-2xl px-10 py-6 rounded-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-8 h-8"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                            />
                        </svg>
                        Join the Community
                    </Link>

                    {/* Community Benefits */}
                    <div className="mt-10 grid gap-4 sm:grid-cols-3">
                        <div className="bg-blue-900/40 rounded-lg p-4 border border-primary/20">
                            <p className="text-primary font-semibold mb-1">Special Promotions</p>
                            <p className="text-white/70 text-sm">Exclusive discounts on mentorship programs</p>
                        </div>
                        <div className="bg-blue-900/40 rounded-lg p-4 border border-primary/20">
                            <p className="text-primary font-semibold mb-1">Free Webinars</p>
                            <p className="text-white/70 text-sm">Learn ways to increase your income from home</p>
                        </div>
                        <div className="bg-blue-900/40 rounded-lg p-4 border border-primary/20">
                            <p className="text-primary font-semibold mb-1">Support Network</p>
                            <p className="text-white/70 text-sm">Connect with nurses on the same journey</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What's Next Section */}
            <section className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8 sm:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
                    What Happens Next?
                </h2>
                <div className="grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
                    <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                            <span className="text-primary font-bold text-xl">1</span>
                        </div>
                        <h3 className="text-white font-semibold mb-2">Check Your Email</h3>
                        <p className="text-white/70 text-sm">Your download link and instructions will arrive shortly</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                            <span className="text-primary font-bold text-xl">2</span>
                        </div>
                        <h3 className="text-white font-semibold mb-2">Download Your Files</h3>
                        <p className="text-white/70 text-sm">Follow the instructions to access your templates or program</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                            <span className="text-primary font-bold text-xl">3</span>
                        </div>
                        <h3 className="text-white font-semibold mb-2">Start Your Journey</h3>
                        <p className="text-white/70 text-sm">Begin customizing and take the first step to remote nursing</p>
                    </div>
                </div>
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
