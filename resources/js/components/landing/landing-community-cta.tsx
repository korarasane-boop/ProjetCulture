import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { register } from '@/routes';
import { Link } from '@inertiajs/react';
import { CheckCircle2 } from 'lucide-react';

const WORKFLOW_STEPS = [
    {
        title: 'Soumettre une contribution',
        detail: 'Histoires, traductions, médias audio ou vidéo enrichis de métadonnées locales.',
    },
    {
        title: 'Modération collaborative',
        detail: 'Modérateurs et administrateurs vérifient la cohérence linguistique et la conformité éthique.',
    },
    {
        title: 'Publication & diffusion',
        detail: 'Une fois validé, le contenu rejoint la cartographie des régions et notifie les abonnés.',
    },
];

interface LandingCommunityCtaProps {
    className?: string;
}

export default function LandingCommunityCta({
    className,
}: LandingCommunityCtaProps) {
    return (
        <section className={cn('bg-secondary/20 px-6 py-16 lg:py-20', className)}>
            <div className="mx-auto max-w-5xl overflow-hidden rounded-[3rem] border border-border/80 bg-card shadow-[0_35px_85px_rgba(0,0,0,0.08)]">
                <div className="grid gap-8 p-10 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-6">
                        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-muted">
                            Participation communautaire
                        </p>
                        <h2 className="text-3xl font-semibold text-primary lg:text-4xl">
                            Contribuez à la mémoire collective et donnez une voix aux langues nationales
                        </h2>
                        <p className="text-base leading-relaxed text-muted-foreground">
                            La plateforme s’appuie sur les contributeurs (artistes, médiateurs culturels, enseignants) pour
                            documenter, traduire et modérer chaque publication avant diffusion nationale ou dans la diaspora.
                        </p>

                        <Button asChild size="lg" className="w-full sm:w-auto">
                            <Link href={register()}>Devenir contributeur</Link>
                        </Button>
                    </div>

                    <div className="rounded-[2rem] border border-border/60 bg-secondary/30 p-6">
                        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-muted">
                            Parcours de validation
                        </p>
                        <div className="mt-6 space-y-5">
                            {WORKFLOW_STEPS.map((step, index) => (
                                <div key={step.title} className="flex gap-4">
                                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                        <CheckCircle2 className="size-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-primary">
                                            {index + 1}. {step.title}
                                        </p>
                                        <p className="text-sm text-primary/80">{step.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
