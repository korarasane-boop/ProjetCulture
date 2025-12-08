import LandingCommunityCta from '@/components/landing/landing-community-cta';
import LandingContentShowcase from '@/components/landing/landing-content-showcase';
import LandingFooter from '@/components/landing/landing-footer';
import LandingHero from '@/components/landing/landing-hero';
import LandingLanguageRegions from '@/components/landing/landing-language-regions';
import LandingNav from '@/components/landing/landing-nav';
import { type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <LandingNav
                isAuthenticated={Boolean(auth.user)}
                canRegister={canRegister}
                className="w-full"
            />
            <div className="min-h-screen w-full ">
                <LandingHero
                    isAuthenticated={Boolean(auth.user)}
                    canRegister={canRegister}
                    className="w-full"
                />
                <LandingContentShowcase />
                <LandingLanguageRegions />
                <LandingCommunityCta />
                <LandingFooter />
            </div>
        </>
    );
}
