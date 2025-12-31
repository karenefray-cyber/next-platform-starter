import Image from 'next/image';
import Link from 'next/link';

const testimonials = [
    {
        id: 1,
        name: 'Jasmine T.',
        date: 'January 2025',
        rating: 5,
        text: "I was skeptical at first - I'd been a bedside nurse for 12 years and didn't think remote work was realistic. The resume template completely changed my approach. Within 3 weeks of using the template, I landed interviews with TWO major insurance companies. I'm now happily working from home as a utilization review nurse. Can't recommend this enough!",
        role: 'Utilization Review Nurse'
    },
    {
        id: 2,
        name: 'Brittany M.',
        date: 'February 2025',
        rating: 5,
        text: "yo so i was burnt out BAD after 5 years in the ICU. found Remote Nursing Made Simple through a nursing facebook group and figured why not try it. the resume template was super easy to customize and the cover letter template helped me write something that actually sounded professional lol. got a remote case management job last month and im literally crying typing this. so grateful!!",
        role: 'Remote Case Manager'
    },
    {
        id: 3,
        name: 'Patricia H.',
        date: 'March 2025',
        rating: 5,
        text: "As a nurse with 20+ years of experience, I was intimidated by the idea of transitioning to remote work. The templates provided were exceptionally well-organized and professional. The guidance on highlighting transferable skills was invaluable. I secured a telephone triage position within six weeks. The investment was absolutely worth it.",
        role: 'Telephone Triage RN'
    },
    {
        id: 4,
        name: 'Keisha D.',
        date: 'April 2025',
        rating: 5,
        text: "Life changing!! I have two kids under 5 and the bedside schedule was killing me. These templates helped me land a work from home coding job. The best part? I can actually be there for my kids now. My only regret is not finding this sooner. Worth every penny.",
        role: 'Remote Medical Coder'
    },
    {
        id: 5,
        name: 'Amanda R.',
        date: 'May 2025',
        rating: 5,
        text: "I appreciate the attention to detail in these templates. The formatting is clean, ATS-friendly, and presents nursing experience in a way that appeals to remote employers. I applied to 15 positions and received callbacks from 8. Currently employed as a clinical documentation specialist. Highly recommend.",
        role: 'Clinical Documentation Specialist'
    },
    {
        id: 6,
        name: 'Tanya W.',
        date: 'June 2025',
        rating: 5,
        text: "Girl let me tell you - I was STRUGGLING to get any responses on my applications. Spent months applying to remote jobs with no luck. A friend told me about Remote Nursing Made Simple and I was like fine whatever. Redid my whole resume with the template and BAM. Interview requests started coming in. Now I'm doing insurance pre-authorizations from my couch. Dreams do come true honey!",
        role: 'Prior Authorization RN'
    },
    {
        id: 7,
        name: 'Nicole F.',
        date: 'July 2025',
        rating: 5,
        text: "The Interview Skills 101 mentorship program was a game changer for me! I was terrified of interviews and kept bombing them. After my one-on-one guidance session, I finally understood what employers were looking for. The mock interview practice gave me so much confidence. Landed my dream remote UM position on my very next interview!",
        role: 'Utilization Management RN'
    },
    {
        id: 8,
        name: 'Michelle L.',
        date: 'August 2025',
        rating: 5,
        text: "I've purchased resume templates before from other sites and they were all generic garbage. These templates are ACTUALLY designed for nurses. The sections make sense, the keywords are relevant, and the layout is modern without being over the top. Got hired within a month. Remote Nursing Made Simple really knows what they're doing.",
        role: 'Remote Health Coach'
    },
    {
        id: 9,
        name: 'Sandra K.',
        date: 'September 2025',
        rating: 5,
        text: "The Resume Building 101 program was worth every single penny! I invested in the full package and the one-on-one resume building guidance was incredible. My mentor helped me completely reframe my 15 years of bedside experience in a way that actually appealed to remote employers. I had 3 job offers within two weeks of sending out my new resume!",
        role: 'Quality Assurance RN'
    },
    {
        id: 10,
        name: 'Crystal J.',
        date: 'October 2025',
        rating: 5,
        text: "real talk - the cover letter template alone is worth it. i never knew how to write a cover letter that didn't sound robotic. the template gave me a framework that actually showed my personality while staying professional. recruiters commented on how my application stood out. now doing telephonic nursing from my apartment. no more 12 hour shifts on my feet!",
        role: 'Telephonic Nurse'
    },
    {
        id: 11,
        name: 'Danielle S.',
        date: 'November 2025',
        rating: 5,
        text: "I did the Self Paced Special and it was perfect for my schedule. As a mom working night shifts, I needed something I could work through on my own time. The video guides broke everything down so clearly. The interview tips video alone taught me things I never knew about virtual interviews. Got my first remote nursing job last month!",
        role: 'Remote Case Manager'
    },
    {
        id: 12,
        name: 'Lauren B.',
        date: 'December 2025',
        rating: 5,
        text: "The mentorship program completely changed my career trajectory. I was stuck in a toxic hospital environment and had no idea how to break into remote work. The personalized guidance helped me identify my transferable skills and market myself effectively. Now I work from home, set my own schedule, and actually enjoy my career again. This investment paid for itself within the first month of my new salary!",
        role: 'Clinical Documentation Specialist'
    }
];

function StarRating({ rating }) {
    return (
        <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
                <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill={i < rating ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-500'}`}
                >
                    <path
                        fillRule="evenodd"
                        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                        clipRule="evenodd"
                    />
                </svg>
            ))}
        </div>
    );
}

export default function TestimonialsPage() {
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-lg min-h-[250px] sm:min-h-[300px] flex items-center">
                <Image
                    src="/images/nurse-banner.jpeg"
                    alt="Testimonials background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/75 to-blue-900/60" />
                <div className="relative z-10 p-8 sm:p-12 lg:p-16 text-center w-full">
                    <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-white">
                        Success Stories
                    </h1>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto">
                        Hear from nurses who have successfully transitioned to remote work with these templates and guidance
                    </p>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="grid gap-6 md:grid-cols-2">
                {testimonials.map((testimonial) => (
                    <div
                        key={testimonial.id}
                        className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-6 sm:p-8 border border-primary/10 hover:border-primary/30 transition-colors"
                    >
                        <div className="flex flex-col gap-4">
                            {/* Header */}
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-white font-semibold">{testimonial.name}</p>
                                    <p className="text-primary text-sm font-semibold">{testimonial.role}</p>
                                </div>
                                <span className="text-white/60 text-sm">{testimonial.date}</span>
                            </div>

                            {/* Rating */}
                            <StarRating rating={testimonial.rating} />

                            {/* Quote */}
                            <div className="relative">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    className="w-8 h-8 text-primary/20 absolute -top-2 -left-2"
                                >
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                                <p className="text-white/90 leading-relaxed pl-6">
                                    {testimonial.text}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* CTA Section */}
            <section className="text-center rounded-lg bg-gradient-to-br from-secondary/30 to-blue-800/50 p-8 sm:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    Ready to Write Your Success Story?
                </h2>
                <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                    Join the growing community of nurses who have successfully transitioned to remote work. Get started with these professionally designed templates today.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Link
                        href="/resume-templates"
                        className="btn text-lg px-6 py-3 no-underline"
                    >
                        Browse Resume Templates
                    </Link>
                    <Link
                        href="/cover-letter-template"
                        className="btn btn-outline text-lg px-6 py-3 no-underline border-2 border-primary bg-primary text-blue-900 hover:bg-primary/90"
                    >
                        Get Cover Letter Template
                    </Link>
                </div>
            </section>

            {/* Back Link */}
            <section className="text-center">
                <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
                    &larr; Back to Home
                </Link>
            </section>
        </div>
    );
}
