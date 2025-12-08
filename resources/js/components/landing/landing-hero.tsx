import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { dashboard, register } from '@/routes';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const HERO_IMAGE = '/images/folder-1/image3.jpg';


interface LandingHeroProps {
  isAuthenticated: boolean;
  canRegister: boolean;
  className?: string;
}

export default function LandingHero({
  isAuthenticated,
  canRegister,
  className,
}: LandingHeroProps) {
  const primaryCtaHref = isAuthenticated
    ? dashboard()
    : canRegister
      ? register()
      : '/ressources';

  const primaryCtaLabel = isAuthenticated
    ? 'Ouvrir le tableau de bord'
    : canRegister
      ? 'Créer un compte'
      : 'Explorer la plateforme';

  return (
    <section className={cn('relative overflow-hidden bg-primary text-primary-foreground', className)}>
      {/* Background image + overlays */}
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#441120]/70 via-[#5b1a2a]/50 to-[#5a6c37]/40 mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-sm">
            <Sparkles className="size-4" />
            Culture béninoise
          </div>

          {/* Main texts */}
          <div className="mt-10 space-y-6">
            <p className="text-lg font-medium text-white/80 lg:text-xl">
              Des récits authentiques, une mémoire partagée et des expériences immersives pour toute la diaspora.
            </p>

            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Centralisez, racontez et rayonnez l'héritage du Bénin
            </h1>

            <p className="max-w-3xl text-lg leading-relaxed text-white/90 lg:text-xl">
              Culture Bénin fédère institutions, communautés et acteurs créatifs pour valoriser nos patrimoines matériels et immatériels grâce à une plateforme numérique unique.
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 hover:shadow-xl transition-all duration-300"
            >
              <Link href={primaryCtaHref}>{primaryCtaLabel}</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/50 bg-transparent text-white hover:bg-white/10 hover:border-white/70 transition-all duration-300"
            >
              <Link href="/contribuer" className="flex items-center gap-2">
                Contribuer
                <ArrowUpRight className="size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
