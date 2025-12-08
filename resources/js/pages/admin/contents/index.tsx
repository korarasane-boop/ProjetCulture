import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import adminRoutes from '@/routes/admin';
import contentsRoutes from '@/routes/contents';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Filter, RefreshCcw, Search } from 'lucide-react';
import { type FormEvent, useEffect, useMemo, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Tableau de bord', href: dashboard().url },
    { title: 'Contenus', href: adminRoutes.contents.index().url },
];

const premiumOptions = [
    { label: 'Tous', value: '' },
    { label: 'Premium uniquement', value: '1' },
    { label: 'Gratuit uniquement', value: '0' },
];

type ContentFilters = {
    search?: string | null;
    status?: string | null;
    language?: string | null;
    premium?: string | null;
};

type ContentRecord = {
    id: number;
    titre: string;
    slug: string;
    statut: string;
    premium: boolean;
    prix?: string | number | null;
    devise?: string | null;
    publie_le?: string | null;
    valide_le?: string | null;
    langue?: { id: number; nom: string; code?: string | null } | null;
    type?: { id: number; nom: string } | null;
    auteur?: { id: number; nom: string; role?: string | null } | null;
    statistiques?: { vues?: number; note_moyenne?: number | string | null; nombre_notes?: number };
};

type PaginationLink = {
    url: string | null;
    label: string;
    page: number | null;
    active: boolean;
};

type ContentCollection = {
    data: ContentRecord[];
    links: { first: string | null; last: string | null; prev: string | null; next: string | null };
    meta: {
        current_page: number;
        from: number | null;
        last_page: number;
        links: PaginationLink[];
        path: string;
        per_page: number;
        to: number | null;
        total: number;
    };
};

type AdminContentsPageProps = {
    contents: ContentCollection;
    filters: ContentFilters;
    statusOptions: Array<{ label: string; value: string | null }>;
    languageOptions: Array<{ label: string; value: string; code?: string | null }>;
};

export default function AdminContentsPage({ contents, filters, statusOptions, languageOptions }: AdminContentsPageProps) {
    const [searchValue, setSearchValue] = useState(filters.search ?? '');

    useEffect(() => {
        setSearchValue(filters.search ?? '');
    }, [filters.search]);

    const applyFilters = (overrides: Partial<ContentFilters> = {}, includeSearchField = false) => {
        const nextFilters: ContentFilters = {
            ...filters,
            ...(includeSearchField ? { search: searchValue.trim() || null } : {}),
            ...overrides,
        };

        const query: Record<string, string> = {};

        if (nextFilters.search) {
            query.search = nextFilters.search;
        }

        if (nextFilters.status) {
            query.status = nextFilters.status;
        }

        if (nextFilters.language) {
            query.language = nextFilters.language;
        }

        if (nextFilters.premium !== null && nextFilters.premium !== undefined && nextFilters.premium !== '') {
            query.premium = nextFilters.premium;
        }

        router.get(adminRoutes.contents.index().url, query, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        applyFilters({ search: searchValue.trim() || null }, true);
    };

    const handleStatusChange = (value: string) => {
        applyFilters({ status: value || null });
    };

    const handleLanguageChange = (value: string) => {
        applyFilters({ language: value || null });
    };

    const handlePremiumChange = (value: string) => {
        applyFilters({ premium: value === '' ? null : value });
    };

    const handleReset = () => {
        setSearchValue('');
        router.get(adminRoutes.contents.index().url, {}, {
            preserveState: false,
            preserveScroll: true,
            replace: true,
        });
    };

    const totals = useMemo(() => {
        const current = contents.data.length;
        const premiumCount = contents.data.filter((item) => item.premium).length;
        const pendingCount = contents.data.filter((item) => item.statut === 'en_attente').length;
        return { current, premiumCount, pendingCount };
    }, [contents.data]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Gestion des contenus" />
            <div className="space-y-8">
                <Card className="border-border/70 shadow-sm">
                    <CardHeader className="gap-4">
                        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                            <div>
                                <CardTitle className="text-2xl font-semibold text-foreground">
                                    Contenus publies
                                </CardTitle>
                                <CardDescription className="text-base">
                                    Surveillez les publications, affinez par statut, langue ou premium puis ouvrez les fiches detaillees.
                                </CardDescription>
                            </div>
                            <Button asChild variant="outline" className="w-full border-border/60 text-sm lg:w-auto">
                                <Link href={dashboard().url}>Retour au tableau</Link>
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <dl className="grid gap-3 rounded-2xl border border-border/60 bg-muted/20 p-4 text-sm text-muted-foreground md:grid-cols-3">
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Resultats affiches</dt>
                                <dd className="text-lg font-semibold text-foreground">{totals.current}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Premium sur cette page</dt>
                                <dd className="text-lg font-semibold text-foreground">{totals.premiumCount}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">En attente sur cette page</dt>
                                <dd className="text-lg font-semibold text-foreground">{totals.pendingCount}</dd>
                            </div>
                        </dl>
                        <form onSubmit={handleSearchSubmit} className="grid gap-4 lg:grid-cols-4">
                            <label className="flex flex-col gap-2 lg:col-span-2">
                                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Recherche</span>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        value={searchValue}
                                        onChange={(event) => setSearchValue(event.target.value)}
                                        placeholder="Titre ou slug"
                                        className="pl-9"
                                        type="search"
                                    />
                                </div>
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Statut</span>
                                <Select value={filters.status ?? ''} onValueChange={handleStatusChange}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Tous les statuts" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {statusOptions.map((option) => (
                                            <SelectItem key={`${option.label}-${option.value ?? 'all'}`} value={option.value ?? ''}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Langue</span>
                                <Select value={filters.language ?? ''} onValueChange={handleLanguageChange}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Toutes les langues" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">Toutes</SelectItem>
                                        {languageOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label} {option.code ? `(${option.code.toUpperCase()})` : ''}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Premium</span>
                                <Select value={filters.premium ?? ''} onValueChange={handlePremiumChange}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Tous" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {premiumOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </label>
                            <div className="flex flex-wrap gap-3 lg:col-span-4">
                                <Button type="submit" className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 lg:flex-none">
                                    <Filter className="h-4 w-4" />
                                    Appliquer
                                </Button>
                                <Button type="button" variant="ghost" className="flex-1 gap-2 lg:flex-none" onClick={handleReset}>
                                    <RefreshCcw className="h-4 w-4" />
                                    Reinitialiser
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card className="border-border/70 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-xl font-semibold text-foreground">Liste des contenus</CardTitle>
                        <CardDescription>
                            {contents.meta.total} contenu(x) au total. Utilisez les filtres pour cibler une selection et ouvrir la fiche publique.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {contents.data.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[720px] border-collapse text-sm">
                                    <thead>
                                        <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                                            <th className="px-4 py-3 font-semibold">Titre</th>
                                            <th className="px-4 py-3 font-semibold">Statut</th>
                                            <th className="px-4 py-3 font-semibold">Langue</th>
                                            <th className="px-4 py-3 font-semibold">Premium</th>
                                            <th className="px-4 py-3 font-semibold">Publication</th>
                                            <th className="px-4 py-3 font-semibold">Auteur</th>
                                            <th className="px-4 py-3 font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {contents.data.map((content) => (
                                            <ContentRow key={content.id} content={content} />
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <Card className="border-dashed border-border/70 bg-muted/10">
                                <CardContent className="py-10 text-center text-muted-foreground">
                                    Aucun contenu ne correspond a ce filtre.
                                </CardContent>
                            </Card>
                        )}
                        <PaginationControls meta={contents.meta} />
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

function ContentRow({ content }: { content: ContentRecord }) {
    const publicUrl = contentsRoutes.show({ content: content.slug }).url;
    const authorUrl = content.auteur?.id
        ? adminRoutes.users.show({ user: content.auteur.id }).url
        : null;

    return (
        <tr className="border-b border-border/50 last:border-0">
            <td className="px-4 py-4">
                <div className="space-y-1">
                    <Link href={publicUrl} className="font-semibold text-foreground underline-offset-4 hover:underline">
                        {content.titre || 'Titre manquant'}
                    </Link>
                    <p className="text-xs text-muted-foreground">{content.slug}</p>
                    {content.type && (
                        <p className="text-xs text-muted-foreground">Type: {content.type.nom}</p>
                    )}
                </div>
            </td>
            <td className="px-4 py-4">
                <StatusBadge status={content.statut} />
            </td>
            <td className="px-4 py-4">
                <LanguageBadge language={content.langue} />
            </td>
            <td className="px-4 py-4">
                <PremiumBadge premium={content.premium} price={content.prix} currency={content.devise} />
            </td>
            <td className="px-4 py-4">
                <p className="text-sm font-medium text-foreground">{formatRelativeDate(content.publie_le ?? content.valide_le)}</p>
                <p className="text-xs text-muted-foreground">{formatFullDate(content.publie_le ?? content.valide_le)}</p>
                {content.statistiques?.vues ? (
                    <p className="text-xs text-muted-foreground">{content.statistiques.vues} vues</p>
                ) : null}
            </td>
            <td className="px-4 py-4">
                {authorUrl ? (
                    <Link href={authorUrl} className="text-sm font-semibold text-foreground underline-offset-4 hover:underline">
                        {content.auteur?.nom}
                    </Link>
                ) : (
                    <p className="text-sm font-semibold text-foreground">Auteur inconnu</p>
                )}
                <p className="text-xs text-muted-foreground">{content.auteur?.role ?? 'Role non defini'}</p>
            </td>
            <td className="px-4 py-4">
                <div className="flex flex-wrap gap-2">
                    <Button asChild size="sm" variant="outline" className="border-border/70">
                        <Link href={publicUrl}>Voir</Link>
                    </Button>
                    {authorUrl && (
                        <Button asChild size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground">
                            <Link href={authorUrl}>Auteur</Link>
                        </Button>
                    )}
                </div>
            </td>
        </tr>
    );
}

function StatusBadge({ status }: { status: string }) {
    const config: Record<string, { label: string; className: string }> = {
        brouillon: { label: 'Brouillon', className: 'border-slate-200 text-slate-700' },
        en_attente: { label: 'En attente', className: 'border-amber-200 text-amber-700' },
        publie: { label: 'Publie', className: 'border-emerald-200 text-emerald-700' },
        archive: { label: 'Archive', className: 'border-zinc-200 text-zinc-700' },
    };

    const item = config[status] ?? { label: status, className: 'border-border/60 text-foreground' };

    return (
        <Badge variant="outline" className={cn('text-xs uppercase tracking-wide', item.className)}>
            {item.label}
        </Badge>
    );
}

function LanguageBadge({ language }: { language?: ContentRecord['langue'] }) {
    if (!language) {
        return <Badge variant="outline" className="text-xs text-muted-foreground">N/A</Badge>;
    }

    return (
        <Badge variant="secondary" className="text-xs font-medium">
            {language.nom}
            {language.code ? <span className="ml-1 text-muted-foreground">({language.code.toUpperCase()})</span> : null}
        </Badge>
    );
}

function PremiumBadge({ premium, price, currency }: { premium: boolean; price?: string | number | null; currency?: string | null }) {
    if (!premium) {
        return (
            <Badge variant="outline" className="text-xs text-emerald-700">
                Gratuit
            </Badge>
        );
    }

    return (
        <div className="space-y-1">
            <Badge variant="outline" className="text-xs text-amber-700">
                Premium
            </Badge>
            {price && (
                <p className="text-xs text-muted-foreground">{price} {currency ?? ''}</p>
            )}
        </div>
    );
}

function PaginationControls({ meta }: { meta: ContentCollection['meta'] }) {
    if (!meta.links?.length || meta.total <= meta.per_page) {
        return null;
    }

    const visit = (url: string | null) => {
        if (!url) {
            return;
        }

        router.get(url, {}, { preserveScroll: true, preserveState: true });
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/70 bg-white p-4 text-sm">
            <p className="text-muted-foreground">
                {meta.from ?? 0}-{meta.to ?? 0} sur {meta.total}
            </p>
            <div className="flex flex-wrap gap-2">
                {meta.links.map((link, index) => (
                    <button
                        key={`${link.label}-${index}`}
                        type="button"
                        onClick={() => visit(link.url)}
                        disabled={!link.url || link.active}
                        className={cn(
                            'rounded-full border px-3 py-1 text-sm transition-colors',
                            link.active
                                ? 'border-primary bg-primary text-white'
                                : link.url
                                    ? 'border-border/70 text-foreground hover:bg-muted/60'
                                    : 'border-border/40 text-muted-foreground'
                        )}
                    >
                        {formatPaginationLabel(link.label)}
                    </button>
                ))}
            </div>
        </div>
    );
}

function formatPaginationLabel(label: string) {
    if (label.includes('previous')) {
        return 'Precedent';
    }

    if (label.includes('next')) {
        return 'Suivant';
    }

    return label;
}

function formatRelativeDate(value?: string | null) {
    if (!value) {
        return 'Non defini';
    }

    const date = new Date(value);
    const diffSeconds = (Date.now() - date.getTime()) / 1000;

    if (diffSeconds < 60) {
        return "a l'instant";
    }

    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes < 60) {
        return `il y a ${diffMinutes} min`;
    }

    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) {
        return `il y a ${diffHours} h`;
    }

    const diffDays = Math.floor(diffHours / 24);
    return `il y a ${diffDays} j`;
}

function formatFullDate(value?: string | null) {
    if (!value) {
        return 'N/A';
    }

    return new Date(value).toLocaleString('fr-FR', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    });
}
