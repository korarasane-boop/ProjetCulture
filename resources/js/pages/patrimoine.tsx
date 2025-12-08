import LandingFooter from '@/components/landing/landing-footer';
import LandingNav from '@/components/landing/landing-nav';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

const numberFormatter = new Intl.NumberFormat('fr-FR');

type HeroStat = { label: string; value: number; helper: string };
type HeroData = {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    cover: string;
    gallery: string[];
    stats: HeroStat[];
    cta: Array<{ label: string; href: string }>;
};

type CollectionItem = {
    id: number;
    title: string;
    excerpt: string;
    image: string;
    location: string;
    period: string;
    category: string;
    themes: string[];
};

type CollectionsData = {
    title: string;
    description: string;
    items: CollectionItem[];
};

type TimelineEntry = {
    year: string;
    title: string;
    description: string;
    image: string;
};

type TimelineData = {
    title: string;
    items: TimelineEntry[];
};

type GalleryItem = {
    image: string;
    caption: string;
    location: string;
    theme: string;
};

type GalleryData = {
    title: string;
    items: GalleryItem[];
};

type VoiceItem = {
    quote: string;
    author: string;
    role: string;
    portrait: string;
};

type VoicesData = {
    title: string;
    items: VoiceItem[];
};

type PatrimoinePageProps = {
    canRegister: boolean;
    hero: HeroData;
    collections: CollectionsData;
    timeline: TimelineData;
    gallery: GalleryData;
    voices: VoicesData;
};

export default function PatrimoinePage({
    canRegister,
    hero,
    collections,
    timeline,
    gallery,
    voices,
}: PatrimoinePageProps) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Patrimoine">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <LandingNav isAuthenticated={Boolean(auth.user)} canRegister={canRegister} />
            <main className="min-h-screen bg-[#f7f2ea] pt-28">
                <section className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-6">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{hero.eyebrow}</p>
                        <div className="space-y-3">
                            <h1 className="text-3xl font-semibold text-[#2b0f1a] lg:text-5xl">{hero.title}</h1>
                            <p className="text-lg font-medium text-[#5c2a38]">{hero.subtitle}</p>
                            <p className="text-base text-muted-foreground">{hero.description}</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {hero.cta.map((item) => (
                                <Button
                                    key={item.label}
                                    asChild
                                    className={cn('rounded-full px-6 py-2', {
                                        'bg-[#5b1a2a] text-white hover:bg-[#5b1a2a]/90': hero.cta[0].label === item.label,
                                        'bg-white text-[#5b1a2a] shadow border border-[#5b1a2a]/20 hover:bg-white/80': hero.cta[0].label !== item.label,
                                    })}
                                >
                                    <Link href={item.href}>{item.label}</Link>
                                </Button>
                            ))}
                        </div>
                        <div className="grid gap-4 sm:grid-cols-3">
                            {hero.stats.map((stat) => (
                                <Card key={stat.label} className="border-none bg-white/80 shadow">
                                    <CardHeader className="space-y-1">
                                        <CardDescription className="text-xs uppercase tracking-wide text-muted-foreground">
                                            {stat.label}
                                        </CardDescription>
                                        <CardTitle className="text-3xl text-[#5b1a2a]">
                                            {numberFormatter.format(stat.value)}
                                        </CardTitle>
                                        <p className="text-xs text-muted-foreground">{stat.helper}</p>
                                    </CardHeader>
                                </Card>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div
                            className="relative h-80 w-full overflow-hidden rounded-[2rem] border border-white/30 bg-cover bg-center shadow-xl"
                            style={{ backgroundImage: `url(${hero.cover})` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-3">
                            {hero.gallery.map((image, index) => (
                                <div
                                    key={`${image}-${index}`}
                                    className="h-28 rounded-2xl border border-white/40 bg-cover bg-center shadow"
                                    style={{ backgroundImage: `url(${image})` }}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-6xl px-4 py-12">
                    <div className="space-y-4">
                        <p className="text-sm uppercase tracking-[0.35em] text-primary">Collections</p>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-[#2b0f1a]">{collections.title}</h2>
                                <p className="text-base text-muted-foreground">{collections.description}</p>
                            </div>
                            <Button asChild variant="outline" className="rounded-full border-[#5b1a2a]/30 text-[#5b1a2a]">
                                <Link href="/ressources">Consulter les fiches</Link>
                            </Button>
                        </div>
                    </div>
                    <div className="mt-8 grid gap-6 lg:grid-cols-3">
                        {collections.items.map((item) => (
                            <article key={item.id} className="rounded-[2rem] border border-[#5b1a2a]/10 bg-white shadow">
                                <div
                                    className="h-56 rounded-t-[2rem] bg-cover bg-center"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                <div className="space-y-4 p-6">
                                    <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
                                        <span>{item.location}</span>
                                        <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                                        <span>{item.period}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-[#2b0f1a]">{item.title}</h3>
                                        <p className="mt-2 text-sm text-muted-foreground">{item.excerpt}</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge className="rounded-full bg-[#5b1a2a] text-white">{item.category}</Badge>
                                        {item.themes.map((theme) => (
                                            <Badge key={theme} variant="outline" className="rounded-full border-[#5b1a2a]/30 text-[#5b1a2a]">
                                                {theme}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="bg-white/80">
                    <div className="mx-auto max-w-6xl px-4 py-12">
                        <div className="space-y-3">
                            <p className="text-sm uppercase tracking-[0.35em] text-primary">Chroniques</p>
                            <h2 className="text-2xl font-semibold text-[#2b0f1a]">{timeline.title}</h2>
                        </div>
                        <div className="mt-10 space-y-6">
                            {timeline.items.map((entry, index) => (
                                <div
                                    key={`${entry.title}-${entry.year}`}
                                    className="grid gap-6 rounded-3xl border border-[#5b1a2a]/15 bg-[#fefcf8] p-6 shadow-sm lg:grid-cols-[1fr_1.2fr]"
                                >
                                    <div className="space-y-4">
                                        <span className="inline-flex items-center rounded-full border border-[#5b1a2a]/30 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#5b1a2a]">
                                            {entry.year}
                                        </span>
                                        <h3 className="text-xl font-semibold text-[#2b0f1a]">{entry.title}</h3>
                                        <p className="text-sm text-muted-foreground">{entry.description}</p>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <span>Sequence {index + 1}</span>
                                            <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                                            <span>Dossier patrimoine</span>
                                        </div>
                                    </div>
                                    <div
                                        className="h-64 rounded-3xl bg-cover bg-center"
                                        style={{ backgroundImage: `url(${entry.image})` }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-6xl px-4 py-12">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="text-sm uppercase tracking-[0.35em] text-primary">Galerie</p>
                            <h2 className="text-2xl font-semibold text-[#2b0f1a]">{gallery.title}</h2>
                        </div>
                        <Button variant="ghost" className="rounded-full text-sm text-[#5b1a2a]">
                            Telecharger les planches
                        </Button>
                    </div>
                    <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {gallery.items.map((item, index) => (
                            <div
                                key={`${item.image}-${index}`}
                                className="group overflow-hidden rounded-3xl border border-[#5b1a2a]/10 bg-white shadow"
                            >
                                <div
                                    className="h-56 bg-cover bg-center transition duration-500 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                <div className="space-y-1 p-4">
                                    <p className="text-sm font-semibold text-[#2b0f1a]">{item.caption}</p>
                                    <p className="text-xs text-muted-foreground">{item.location} - {item.theme}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-[#2b0f1a] py-16 text-white">
                    <div className="mx-auto max-w-6xl px-4">
                        <div className="space-y-3">
                            <p className="text-sm uppercase tracking-[0.35em] text-white/70">Temoignages</p>
                            <h2 className="text-2xl font-semibold">{voices.title}</h2>
                        </div>
                        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {voices.items.map((voice) => (
                                <Card key={voice.author} className="border-white/20 bg-white/5 text-white">
                                    <CardHeader className="flex flex-col gap-3">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="size-12 rounded-full border border-white/40 bg-cover bg-center"
                                                style={{ backgroundImage: `url(${voice.portrait})` }}
                                            />
                                            <div>
                                                <CardTitle className="text-lg">{voice.author}</CardTitle>
                                                <CardDescription className="text-white/80">{voice.role}</CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm leading-relaxed text-white/90">"{voice.quote}"</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <LandingFooter />
        </>
    );
}
