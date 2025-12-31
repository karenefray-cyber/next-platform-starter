import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
    title: 'About Me & My Story | Remote Nursing Made Simple'
};

export default function AboutPage() {
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            {/* Hero Section with Banner Image */}
            <section className="relative overflow-hidden rounded-lg min-h-[300px] sm:min-h-[350px] flex items-center">
                <Image
                    src="/images/nurse-banner.jpeg"
                    alt="About Me background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/75 to-blue-900/60" />
                <div className="relative z-10 p-8 sm:p-12 lg:p-16 text-center w-full">
                    <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-white">
                        About Me & My Story
                    </h1>
                    <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                        From Bedside Burnout to Remote Freedom
                    </p>
                </div>
            </section>

            {/* The Beginning */}
            <section className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8 sm:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Where It All Began</h2>
                <div className="prose prose-lg text-white/90 max-w-none space-y-6">
                    <p className="leading-relaxed">
                        I remember the day I became a nurse like it was yesterday. I was so full of hope, so eager to make a difference in people&apos;s lives. I started my career in home health, traveling from house to house, caring for patients in their most vulnerable moments. I loved the connection, the one-on-one time with each patient, watching them heal in the comfort of their own homes.
                    </p>
                    <p className="leading-relaxed">
                        But nursing has a way of testing you. From home health, I moved into skilled nursing facilities where the pace was faster, the demands were higher, and the emotional toll was immense. I watched residents become like family, only to say goodbye far too often. But I kept going, because that&apos;s what nurses do.
                    </p>
                </div>
            </section>

            {/* The Hospital Years */}
            <section className="rounded-lg bg-gradient-to-br from-secondary/30 to-blue-800/50 p-8 sm:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">The Hospital Years</h2>
                <div className="prose prose-lg text-white/90 max-w-none space-y-6">
                    <p className="leading-relaxed">
                        Then came the hospital. Telemetry. Med-Surg. The endless beeping of monitors, the constant codes, the overwhelming feeling of never having enough time, enough hands, enough of yourself to give. I would come home with my feet aching, my back screaming, and my heart heavy from everything I had witnessed that day.
                    </p>
                    <p className="leading-relaxed">
                        But nothing could have prepared me for Pediatrics and the Pediatric Step-Down ICU. Holding tiny hands, comforting scared parents, fighting alongside these little warriors who were battling things no child should ever have to face. Some of those faces still visit me in my dreams. The triumphs were incredible - watching a child finally go home, healthy and smiling. But the losses... those losses broke something inside of me.
                    </p>
                </div>
            </section>

            {/* The Breaking Point */}
            <section className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8 sm:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">The Breaking Point</h2>
                <div className="prose prose-lg text-white/90 max-w-none space-y-6">
                    <p className="leading-relaxed">
                        If you&apos;re reading this and nodding along, if your heart is racing because you see yourself in my story - I need you to know that I understand. I understand the bone-deep exhaustion that sleep can&apos;t fix. I understand crying in your car before your shift, during your lunch break, and on the drive home. I understand feeling like you have nothing left to give, yet somehow showing up again and again because that&apos;s who you are.
                    </p>
                    <p className="leading-relaxed">
                        I was drowning. The 12-hour shifts that turned into 14 hours. Missing holidays, birthdays, anniversaries. My body was breaking down. My spirit was fading. I started to wonder if this was really what I signed up for. Was this sustainable? Could I do this for another 20, 30 years?
                    </p>
                </div>
            </section>

            {/* The Turning Point */}
            <section className="rounded-lg bg-gradient-to-br from-secondary/30 to-blue-800/50 p-8 sm:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">The Turning Point</h2>
                <div className="prose prose-lg text-white/90 max-w-none space-y-6">
                    <p className="leading-relaxed">
                        And then, my son was born.
                    </p>
                    <p className="leading-relaxed">
                        Looking into his eyes for the first time changed everything. Here was this perfect little person who needed me, who deserved the best version of me - not the exhausted, burnt-out shell I had become. The thought of leaving him to go back to those grueling shifts, of missing his first steps, his first words, his first everything... it was unbearable.
                    </p>
                    <p className="leading-relaxed">
                        I made a decision that day. Being home with my newborn was more important than bedside fatigue. My family deserved more. I deserved more. But I still loved nursing - I just needed to find a different way.
                    </p>
                </div>
            </section>

            {/* The Discovery */}
            <section className="rounded-lg bg-gradient-to-br from-blue-800/40 to-blue-900/60 p-8 sm:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Finding a New Path</h2>
                <div className="prose prose-lg text-white/90 max-w-none space-y-6">
                    <p className="leading-relaxed">
                        That&apos;s when I discovered remote nursing. It sounded too good to be true at first - using my clinical expertise, my years of hard-earned experience, all from the comfort of my home? Working while my baby napped in the next room? It seemed impossible.
                    </p>
                    <p className="leading-relaxed">
                        But it wasn&apos;t impossible. It just required a different approach. I had to learn how to translate my bedside experience into language that remote employers understood. I had to revamp my resume, nail my interviews, and believe that I deserved this opportunity.
                    </p>
                    <p className="leading-relaxed">
                        And now? Now I work from home. I&apos;m present for my son&apos;s milestones. I have energy at the end of the day. My back doesn&apos;t ache constantly. I still use my nursing skills every single day, but I also have my life back.
                    </p>
                </div>
            </section>

            {/* Why I Created This */}
            <section className="rounded-lg bg-gradient-to-br from-primary/20 via-blue-800/60 to-blue-900/80 p-8 sm:p-12 border border-primary/30">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Why I Created Remote Nursing Made Simple</h2>
                <div className="prose prose-lg text-white/90 max-w-none space-y-6">
                    <p className="leading-relaxed">
                        I created this because I know you&apos;re out there. You&apos;re the nurse reading this at 2 AM after a brutal shift. You&apos;re the one who loves your profession but hates what it&apos;s doing to your health, your relationships, your soul. You&apos;re the one who dreams of working from home but doesn&apos;t know where to start.
                    </p>
                    <p className="leading-relaxed">
                        I built these templates and programs because I wished someone had done this for me. I spent months figuring out how to craft a resume that would get callbacks. I learned through trial and error what remote nursing employers actually want to hear in interviews. I made every mistake so you don&apos;t have to.
                    </p>
                    <p className="leading-relaxed text-primary font-semibold text-xl">
                        You don&apos;t have to stay stuck. You don&apos;t have to keep sacrificing your health and happiness. There is another way, and I am here to show you exactly how to get there.
                    </p>
                </div>
            </section>

            {/* CTA Section */}
            <section className="text-center rounded-lg bg-gradient-to-br from-secondary/30 to-blue-800/50 p-8 sm:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    Your Story Doesn&apos;t Have to End in Burnout
                </h2>
                <p className="text-white/90 mb-8 max-w-2xl mx-auto text-lg">
                    Let me help you write a new chapter - one where you&apos;re present for your family, where your body isn&apos;t breaking down, where you still get to be a nurse on your own terms. The templates and mentorship programs I&apos;ve created are the exact tools that changed my life. They can change yours too.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Link
                        href="/resume-templates"
                        className="btn text-lg px-8 py-4 no-underline"
                    >
                        Browse Resume Templates
                    </Link>
                    <Link
                        href="/mentorship-programs"
                        className="btn text-lg px-8 py-4 no-underline bg-primary text-blue-900 hover:bg-primary/90"
                    >
                        View Mentorship Programs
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
