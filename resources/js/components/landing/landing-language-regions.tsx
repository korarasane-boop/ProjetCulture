import { cn } from '@/lib/utils';

const REGION_SNAPSHOTS: Array<{
    region: string;
    description: string;
    languages: string[];
    image: string;
}> = [
        {
            region: 'Atacora / Donga',
            description: 'Récits des royaumes de montagne, rites initiatiques et chants polyphoniques.',
            languages: ['Ditammari', 'Fulfulde'],
            image: '/images/folder-3/image3.jpg',
        },
        {
            region: 'Ouémé / Littoral',
            description: 'Danxomé, arts vodun, gastronomies côtières et lexiques maritimes.',
            languages: ['Goun', 'Xwla'],
            image: '/images/folder-3/image5.jpg',
        },
        {
            region: 'Zou / Plateau',
            description: 'Contes fon, textiles d’Abomey et voix féminines qui transmettent les proverbes.',
            languages: ['Fon', 'Yoruba'],
            image: '/images/folder-3/image7.jpg',
        },
        {
            region: 'Borgou / Alibori',
            description: 'Tambours baribas, parcours transfrontaliers et archives de cavalerie.',
            languages: ['Bariba', 'Dendi'],
            image: '/images/folder-3/image4.jpg',
        },
    ];

const LANGUAGE_PILLARS = [
    'Interface bilingue (FR + langues nationales)',
    'Filtres par régions, dialectes et médias',
    'Workflow de traduction et de modération collaborative',
];

interface LandingLanguageRegionsProps {
    className?: string;
}

export default function LandingLanguageRegions({
    className,
}: LandingLanguageRegionsProps) {
    return (
        <section className={cn('bg-primary text-white px-6 py-16 lg:py-20', className)}>
            <div className="mx-auto max-w-6xl space-y-10">
                <div className="space-y-4 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-muted">
                        Langues & régions
                    </p>
                    <h2 className="text-3xl font-semibold text-white lg:text-4xl">
                        Cartographier les langues vivantes et leurs territoires
                    </h2>
                    <p className="text-base text-white">
                        Chaque contribution associe une langue nationale, une traduction optionnelle et une région précise
                        pour refléter la diversité évoquée dans le cahier des charges.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {REGION_SNAPSHOTS.map((snapshot) => (
                        <article
                            key={snapshot.region}
                            className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-[0_25px_45px_rgba(0,0,0,0.08)]"
                        >
                            <div className="absolute inset-0">
                                <div
                                    className="h-full w-full bg-cover bg-center"
                                    style={{ backgroundImage: `url(${snapshot.image})` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                            </div>

                            <div className="relative flex h-full flex-col justify-between p-6 text-white">
                                <div className="space-y-2">
                                    <p className="text-xs uppercase tracking-[0.5em] text-white/80">
                                        Territoire culturel
                                    </p>
                                    <h3 className="text-2xl font-semibold">{snapshot.region}</h3>
                                    <p className="text-sm text-white/90">{snapshot.description}</p>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                                    {snapshot.languages.map((language) => (
                                        <span
                                            key={language}
                                            className="rounded-full border border-white/40 bg-white/10 px-3 py-1"
                                        >
                                            {language}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="grid gap-4 rounded-[2rem] border border-border/60 bg-secondary/30 p-6 text-white shadow-inner sm:grid-cols-3">
                    {LANGUAGE_PILLARS.map((pillar) => (
                        <div key={pillar} className="space-y-2">
                            <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold">
                                Essentiel
                            </span>
                            <p className="text-sm font-medium text-white/90">{pillar}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
