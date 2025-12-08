import { Link } from '@inertiajs/react';
import { Mail, MapPin, Phone } from 'lucide-react';

const PLATFORM_LINKS = [
    { label: 'Patrimoine', href: '/patrimoine' },
    { label: 'Langues', href: '/langues' },
    { label: 'Ressources', href: '/ressources' },
    { label: 'Contribuer', href: '/contribuer' },
];

const COMMUNITY_LINKS = [
    { label: 'Programme Voix du Golfe', href: '/programmes/voix-du-golfe' },
    { label: 'Résidence artistique', href: '/programmes/residences' },
    { label: 'Espace modération', href: '/moderation' },
    { label: 'Guide contributeur', href: '/guide-contributeur' },
];

export default function LandingFooter() {
    return (
        <footer className="relative mt-16 bg-[#1f0b12] text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#5b1a2a_0%,rgba(31,11,18,0.7)_60%)]" aria-hidden="true" />
            <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16">
                <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
                    <div className="space-y-4">
                        <p className="text-lg font-semibold tracking-wide text-primary-foreground/90">
                            Culture Bénin
                        </p>
                        <p className="text-sm text-white/80">
                            Plateforme numérique pour préserver, traduire et diffuser les patrimoines et langues
                            nationales évoqués dans le cahier des charges technique.
                        </p>
                        <p className="text-xs uppercase tracking-[0.35em] text-white/60">
                            Patrimoine • Langues • Diaspora
                        </p>
                    </div>

                    <nav className="space-y-3">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">
                            Plateforme
                        </p>
                        <ul className="space-y-2 text-sm text-white/80">
                            {PLATFORM_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="transition-colors hover:text-primary-foreground"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav className="space-y-3">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">
                            Communauté
                        </p>
                        <ul className="space-y-2 text-sm text-white/80">
                            {COMMUNITY_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="transition-colors hover:text-primary-foreground"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="space-y-3 text-sm text-white/80">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">
                            Contact & ancrage
                        </p>
                        <p className="flex items-start gap-3">
                            <MapPin className="mt-0.5 size-4" />
                            <span>Maison du Patrimoine – Cotonou, Bénin</span>
                        </p>
                        <p className="flex items-center gap-3">
                            <Phone className="size-4" />
                            <a href="tel:+22901020304" className="transition-colors hover:text-primary-foreground">
                                +229 01 02 03 04
                            </a>
                        </p>
                        <p className="flex items-center gap-3">
                            <Mail className="size-4" />
                            <a
                                href="mailto:contact@culture-benin.org"
                                className="transition-colors hover:text-primary-foreground"
                            >
                                contact@culture-benin.org
                            </a>
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
                    <p>© {new Date().getFullYear()} Culture Bénin. Tous droits réservés.</p>
                    <div className="flex gap-4">
                        <Link href="/mentions-legales" className="hover:text-primary-foreground">
                            Mentions légales
                        </Link>
                        <Link href="/politique-confidentialite" className="hover:text-primary-foreground">
                            Politique de confidentialité
                        </Link>
                        <Link href="/accessibilite" className="hover:text-primary-foreground">
                            Accessibilité
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
