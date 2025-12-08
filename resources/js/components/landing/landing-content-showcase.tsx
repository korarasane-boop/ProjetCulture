import { cn } from '@/lib/utils';

const CONTENT_CARDS: Array<{
    title: string;
    description: string;
    languages: string[];
    region: string;
    image: string;
}> = [
        {
            title: 'Histoires & contes vivants',
            description:
                'Transcriptions bilingues, audio narré par des griots et fiches contextuelles pour les classes.',
            languages: ['Fon', 'Yoruba'],
            region: 'Plateau • Zou',
            image: '/images/folder-2/image2.jpg',
        },
        {
            title: 'Recettes & savoir-faire culinaires',
            description:
                'Ingrédients patrimoniaux, gestes filmés et lexique gustatif pour sauvegarder les traditions familiales.',
            languages: ['Goun', 'Français'],
            region: 'Littoral • Ouémé',
            image: '/images/folder-2/image5.jpg',
        },
        {
            title: 'Arts, rituels et musiques',
            description:
                'Costumes, chorégraphies et chants enregistrés avec annotations linguistiques et cartes régionales.',
            languages: ['Ditammari', 'Dendi'],
            region: 'Atacora • Donga',
            image: '/images/folder-2/image8.jpg',
        },
    ];

interface LandingContentShowcaseProps {
    className?: string;
}

export default function LandingContentShowcase({
    className,
}: LandingContentShowcaseProps) {
    return (
        <section className={cn(' ', className)}>
            <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
                <div className="mb-10 space-y-3 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] ">
                        Typologies de contenus
                    </p>
                    <h2 className="text-3xl font-semibold text-black lg:text-4xl">
                        Documenter les savoirs du Bénin sous toutes les formes
                    </h2>
                    <p className="text-base text-muted-foreground">
                        Inspiré du cahier des charges : chaque collection relie une langue, une région et un média
                        (texte, audio, vidéo) pour accélérer la transmission intergénérationnelle.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {CONTENT_CARDS.map((card) => (
                        <article
                            key={card.title}
                            className="group relative overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-[0_25px_65px_rgba(91,26,42,0.08)]"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: `url(${card.image})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black/80" />

                            <div className="relative flex h-full flex-col justify-between p-6 text-white">
                                <div className="space-y-3">
                                    <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs uppercase tracking-[0.3em]">
                                        {card.region}
                                    </span>
                                    <h3 className="text-2xl font-semibold leading-tight">{card.title}</h3>
                                    <p className="text-sm text-white/90">{card.description}</p>
                                </div>

                                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-white/80">
                                    {card.languages.map((lang) => (
                                        <span
                                            key={lang}
                                            className="rounded-full border border-white/40 bg-white/10 px-3 py-1"
                                        >
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
