import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { dashboard, login, register } from '@/routes';
import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS: Array<{ label: string; href: string }> = [
    { label: 'Patrimoine', href: '/patrimoine' },
    { label: 'Langues', href: '/langues' },
    { label: 'Ressources', href: '/ressources' },
    { label: 'Contribuer', href: '/contribuer' }
];

interface LandingNavProps {
    isAuthenticated: boolean;
    canRegister: boolean;
    className?: string;
}

interface LandingNavActionsProps {
    isAuthenticated: boolean;
    canRegister: boolean;
    orientation?: 'horizontal' | 'vertical';
}

function LandingNavActions({
    isAuthenticated,
    canRegister,
    orientation = 'horizontal',
}: LandingNavActionsProps) {
    if (isAuthenticated) {
        return (
            <Button asChild variant="outline" className="text-sm">
                <Link href={dashboard()} className="w-full">
                    Accéder au tableau de bord
                </Link>
            </Button>
        );
    }

    return (
        <div
            className={cn('flex gap-2', {
                'flex-col': orientation === 'vertical',
            })}
        >
            <Button variant="ghost" asChild className="text-sm text-foreground">
                <Link href={login()}>Se connecter</Link>
            </Button>
            {canRegister && (
                <Button asChild className="text-sm">
                    <Link href={register()}>S'inscrire</Link>
                </Button>
            )}
        </div>
    );
}

export default function LandingNav({
    isAuthenticated,
    canRegister,
    className,
}: LandingNavProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen((prev) => !prev);

    return (
        <header className={cn('fixed inset-x-0 top-0 z-50 w-full backdrop-blur-lg supports-backdrop-blur:bg-white/80', className)}>
            <div className="mx-auto flex w-full h-20 items-center justify-between gap-4 border border-border/70 bg-white/95 px-4 py-2 text-sm shadow-sm">
                <div className="flex items-center gap-2 font-semibold text-primary">
                    <span className="text-base">Culture Bénin</span>
                </div>

                <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
                    {NAV_LINKS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="transition-colors hover:text-foreground"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden md:block">
                    <LandingNavActions
                        isAuthenticated={isAuthenticated}
                        canRegister={canRegister}
                    />
                </div>

                <button
                    type="button"
                    aria-label="Ouvrir la navigation"
                    aria-expanded={isMenuOpen}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border text-primary md:hidden"
                    onClick={toggleMenu}
                >
                    {isMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
                </button>
            </div>

            {isMenuOpen && (
                <div className="mx-auto mt-3 flex w-full max-w-6xl flex-col gap-6 rounded-2xl border border-border/70 bg-white px-4 py-4 text-sm shadow-sm md:hidden">
                    <nav className="flex flex-col gap-3 font-medium text-muted-foreground">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="rounded-md px-2 py-1.5 text-base transition-colors hover:bg-primary/10 hover:text-primary"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <LandingNavActions
                        isAuthenticated={isAuthenticated}
                        canRegister={canRegister}
                        orientation="vertical"
                    />
                </div>
            )}
        </header>
    );
}
