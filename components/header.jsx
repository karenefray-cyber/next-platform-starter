import Image from 'next/image';
import Link from 'next/link';
import netlifyLogo from 'public/netlify-logo.svg';
import githubLogo from 'public/images/github-mark-white.svg';
import { CartIcon } from './cart-icon';

const navItems = [
    { linkText: 'Home', href: '/' },
    { linkText: 'About Me', href: '/about' },
    { linkText: 'Resume Templates', href: '/resume-templates' },
    { linkText: 'Cover Letter Template', href: '/cover-letter-template' },
    { linkText: 'Testimonials', href: '/testimonials' },
    { linkText: 'Mentorship Programs', href: '/mentorship-programs' },
    { linkText: 'Connect With Me', href: '/contact' }
];

export function Header() {
    return (
        <nav className="flex flex-wrap items-center gap-4 pt-6 pb-12 sm:pt-12 md:pb-24">
            <Link href="/">
                <Image src={netlifyLogo} alt="Netlify logo" />
            </Link>
            {!!navItems?.length && (
                <ul className="flex flex-wrap gap-x-4 gap-y-1">
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <Link href={item.href} className="inline-flex px-1.5 py-1 sm:px-3 sm:py-2">
                                {item.linkText}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
            <div className="ml-auto flex items-center gap-4">
                <CartIcon />
                <Link
                    href="https://github.com/netlify-templates/next-platform-starter"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Image src={githubLogo} alt="GitHub logo" className="w-7" />
                </Link>
            </div>
        </nav>
    );
}
