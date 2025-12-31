import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
    title: 'Mentorship Programs | Remote Nursing Made Simple'
};

const mentorshipPackages = [
    {
        id: 'self-paced-special',
        title: 'Self Paced Special',
        price: '$80',
        description: 'Get started with everything you need to land your remote nursing position.',
        features: [
            'Choose 1 Template of your choice',
            'Video guide on using the template',
            'Interview tips and tricks video',
            'Includes Cover Letter'
        ],
        highlight: false,
    },
    {
        id: 'resume-building-101',
        title: 'Resume Building 101',
        price: '$200',
        description: 'The complete package for nurses serious about their remote career transition.',
        features: [
            'One-on-one resume building guidance sessions',
            'Access to ALL resume templates',
            'Personalized resume review and feedback',
            'Cover letter template included'
        ],
        highlight: true,
    },
    {
        id: 'interview-skills-101',
        title: 'Interview Skills 101',
        price: '$100',
        description: 'Master the art of interviewing with personalized one-on-one guidance.',
        features: [
            'One-on-one interview guidance sessions',
            'Personalized coaching on tough questions',
            'Mock interview practice',
            'Choose 1 Template of your choice'
        ],
        highlight: false,
    },
];

export default function MentorshipProgramsPage() {
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Hero Section with Banner Image */}
            <section className="relative overflow-hidden rounded-lg min-h-[300px] sm:min-h-[350px] flex items-center">
                {/* Background image */}
                <Image
                    src="/images/nurse-banner.jpeg"
                    alt="Mentorship programs background"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/75 to-blue-900/60" />

                {/* Banner content */}
                <div className="relative z-10 p-8 sm:p-12 lg:p-16 text-center w-full">
                    <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-white">
                        Mentorship Programs
                    </h1>
                    <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                        Take your remote nursing career to the next level with personalized guidance and support from Remote Nursing Made Simple.
                    </p>
                </div>
            </section>

            {/* Packages Grid */}
            <section className="grid gap-8 md:grid-cols-3 items-stretch">
                {mentorshipPackages.map((pkg) => (
                    <div
                        key={pkg.id}
                        className={`relative flex flex-col rounded-lg p-6 sm:p-8 ${
                            pkg.highlight
                                ? 'bg-gradient-to-br from-primary/30 via-blue-800/60 to-blue-900/80 border-2 border-primary shadow-xl shadow-primary/20 md:scale-105 z-10'
                                : 'bg-gradient-to-br from-blue-800/40 to-blue-900/60 border border-primary/20'
                        }`}
                    >
                        {/* Icon */}
                        <div className={`mb-6 w-16 h-16 rounded-xl flex items-center justify-center ${
                            pkg.highlight ? 'bg-primary/30' : 'bg-primary/20'
                        }`}>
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
                                    d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
                                />
                            </svg>
                        </div>

                        {/* Title */}
                        <h2 className="text-2xl font-bold text-white mb-2">{pkg.title}</h2>

                        {/* Price */}
                        <div className="mb-4">
                            <span className={`text-4xl font-bold ${pkg.highlight ? 'text-primary' : 'text-primary'}`}>
                                {pkg.price}
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-white/80 mb-6">{pkg.description}</p>

                        {/* Features */}
                        <div className="mb-8 flex-grow">
                            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wide mb-4">What&apos;s Included:</h3>
                            <ul className="space-y-3">
                                {pkg.features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={2}
                                            stroke="currentColor"
                                            className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                        </svg>
                                        <span className="text-white/90">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Button */}
                        <Link
                            href={`/mentorship-programs/${pkg.id}`}
                            className={`btn text-center ${pkg.highlight ? 'bg-primary text-blue-900 hover:bg-primary/90' : ''}`}
                        >
                            Get Started
                        </Link>
                    </div>
                ))}
            </section>

            {/* Join the Community Section */}
            <section className="text-center py-8 px-4">
                <div className="max-w-3xl mx-auto">
                    <h3 className="text-lg font-medium text-white/70 mb-6">
                        Join the Community
                    </h3>
                    <p className="text-sm text-white/60 mb-8">
                        Get updated on special promotions, exclusive offers, and free resources
                    </p>

                    {/* Bubble Promotions */}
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

                    {/* Join Community Link */}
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

            {/* Back to Home Link */}
            <section className="text-center">
                <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
                    &larr; Back to Home
                </Link>
            </section>
        </div>
    );
}
