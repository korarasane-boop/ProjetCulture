import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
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
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { CheckCircle2, Hourglass, Loader2, ShieldCheck, XCircle } from 'lucide-react';
import { type ReactNode } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Tableau de bord', href: dashboard().url },
    { title: 'Demandes de contribution', href: adminRoutes.contributions.index().url },
];

type ContributionRecord = {
    id: number;
    statut: string;
    motivation?: string | null;
    portfolio?: string | null;
    soumise_le?: string | null;
    revue_le?: string | null;
    notes?: string | null;
    role_demande?: { id: number; nom: string } | null;
    demandeur?: { id: number; nom: string; email: string } | null;
    relecteur?: { id: number; nom: string } | null;
};

type PaginationLink = {
    url: string | null;
    label: string;
    page: number | null;
    active: boolean;
};

type ContributionCollection = {
    data: ContributionRecord[];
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

type ContributionsPageProps = {
    requests: ContributionCollection;
    filters: { status?: string | null };
    statusOptions: Array<{ label: string; value: string | null }>;
};

export default function AdminContributionsPage({ requests, filters, statusOptions }: ContributionsPageProps) {
    const statusValue = filters.status ?? '';

    const handleStatusChange = (value: string) => {
        const query = value ? { status: value } : {};
        router.get(adminRoutes.contributions.index().url, query, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Demandes de contribution" />
            <div className="space-y-8">
                <Card className="border-border/70 shadow-sm">
                    <CardHeader className="gap-4">
                        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                            <div>
                                <CardTitle className="text-2xl font-semibold text-foreground">Demandes de contribution</CardTitle>
                                <CardDescription className="text-base">
                                    {requests.meta.total} demande(s) sur la periode. Filtrez par statut pour prioriser vos actions.
                                </CardDescription>
                            </div>
                            <Button asChild variant="outline" className="w-full border-border/60 text-sm lg:w-auto">
                                <Link href={dashboard().url}>Retour au tableau</Link>
                            </Button>
                        </div>
                        <div className="flex flex-col gap-3 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
                            <div>
                                Page {requests.meta.current_page} / {requests.meta.last_page}
                                <span className="ml-2 text-xs uppercase tracking-wide text-muted-foreground">
                                    {requests.meta.from ?? 0}-{requests.meta.to ?? 0}
                                </span>
                            </div>
                            <div className="w-full lg:w-64">
                                <Select value={statusValue} onValueChange={handleStatusChange}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Par statut" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {statusOptions.map((option) => (
                                            <SelectItem key={`${option.label}-${option.value ?? 'all'}`} value={option.value ?? ''}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                </Card>

                <section className="space-y-4">
                    {requests.data.length > 0 ? (
                        requests.data.map((request) => (
                            <ContributionCard key={request.id} request={request} />
                        ))
                    ) : (
                        <Card className="border-dashed border-border/80 bg-white/60">
                            <CardContent className="py-10 text-center text-muted-foreground">
                                Aucune demande ne correspond a ce filtre.
                            </CardContent>
                        </Card>
                    )}
                </section>

                <PaginationControls meta={requests.meta} />
            </div>
        </AppLayout>
    );
}

function ContributionCard({ request }: { request: ContributionRecord }) {
    const form = useForm({
        review_notes: request.notes ?? '',
        status: '' as 'approuve' | 'refuse' | '',
    });

    const profileUrl = request.demandeur?.id
        ? adminRoutes.users.show({ user: request.demandeur.id }).url
        : null;

    const submitDecision = (decision: 'approuve' | 'refuse') => {
        form.transform((data) => ({
            ...data,
            status: decision,
        }));

        form.patch(adminRoutes.contributions.update({ contributionRequest: request.id }).url, {
            preserveScroll: true,
            onSuccess: () => {
                form.setData('status', '');
            },
        });
    };

    return (
        <Card className="border-border/70 bg-white shadow-sm">
            <CardHeader className="gap-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        {profileUrl ? (
                            <Link
                                href={profileUrl}
                                className="text-lg font-semibold text-foreground underline-offset-4 hover:underline"
                            >
                                {request.demandeur?.nom ?? 'Candidat inconnu'}
                            </Link>
                        ) : (
                            <CardTitle className="text-lg font-semibold text-foreground">
                                {request.demandeur?.nom ?? 'Candidat inconnu'}
                            </CardTitle>
                        )}
                        <CardDescription className="text-sm text-muted-foreground">
                            {request.demandeur?.email ?? 'Email manquant'}
                        </CardDescription>
                    </div>
                    <StatusBadge status={request.statut} />
                </div>
            </CardHeader>
            <CardContent className="space-y-5">
                <div className="grid gap-4 lg:grid-cols-3">
                    <InfoChip label="Role demande" value={request.role_demande?.nom ?? 'Role non precise'} />
                    <InfoChip label="Soumise" value={formatRelativeDate(request.soumise_le)} helper={formatFullDate(request.soumise_le)} />
                    <InfoChip label="Derniere revue" value={request.revue_le ? formatRelativeDate(request.revue_le) : 'Non traite'} helper={formatFullDate(request.revue_le)} />
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <InfoChip label="Relecteur" value={request.relecteur?.nom ?? 'Non assigne'} />
                    <InfoChip label="Portfolio" value={request.portfolio ? 'Voir le dossier' : 'Non fourni'} helper={request.portfolio ?? undefined}>
                        {request.portfolio && (
                            <a
                                href={request.portfolio}
                                target="_blank"
                                rel="noreferrer"
                                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                            >
                                Consulter
                            </a>
                        )}
                    </InfoChip>
                </div>

                {request.motivation && (
                    <div className="rounded-2xl border border-border/60 bg-muted/30 p-4">
                        <p className="text-sm text-muted-foreground whitespace-pre-line">{request.motivation}</p>
                    </div>
                )}

                <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Notes internes
                    <textarea
                        className="mt-2 w-full rounded-2xl border border-border/60 bg-white p-3 text-sm text-foreground outline-none focus:border-primary"
                        rows={3}
                        value={form.data.review_notes}
                        onChange={(event) => form.setData('review_notes', event.target.value)}
                        placeholder="Consignes supplementaires ou justification"
                    />
                </label>
                {form.errors.review_notes && (
                    <p className="text-xs text-destructive">{form.errors.review_notes}</p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                    <Button
                        type="button"
                        variant="ghost"
                        className="border border-transparent text-destructive hover:bg-destructive/10"
                        disabled={form.processing}
                        onClick={() => submitDecision('refuse')}
                    >
                        <XCircle className="h-4 w-4" /> Refuser
                    </Button>
                    <Button
                        type="button"
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                        disabled={form.processing}
                        onClick={() => submitDecision('approuve')}
                    >
                        {form.processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                        Approuver
                    </Button>
                    {profileUrl && (
                        <Button
                            type="button"
                            variant="outline"
                            className="border-border/70"
                            asChild
                        >
                            <Link href={profileUrl}>Voir le profil</Link>
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

function StatusBadge({ status }: { status: string }) {
    const config: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
        en_attente: {
            label: 'En attente',
            className: 'border-amber-200 text-amber-700',
            icon: <Hourglass className="h-3.5 w-3.5" />,
        },
        approuve: {
            label: 'Approuvee',
            className: 'border-emerald-200 text-emerald-700',
            icon: <CheckCircle2 className="h-3.5 w-3.5" />,
        },
        refuse: {
            label: 'Refusee',
            className: 'border-red-200 text-red-700',
            icon: <XCircle className="h-3.5 w-3.5" />,
        },
    };

    const item = config[status] ?? {
        label: status,
        className: 'border-border/60 text-foreground',
        icon: null,
    };

    return (
        <Badge variant="outline" className={cn('inline-flex items-center gap-1.5 text-xs', item.className)}>
            {item.icon}
            {item.label}
        </Badge>
    );
}

function InfoChip({ label, value, helper, children }: { label: string; value: string; helper?: string; children?: ReactNode }) {
    return (
        <div className="rounded-2xl border border-border/60 bg-white/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="mt-1 text-sm font-medium text-foreground">{value}</p>
            {helper && <p className="text-xs text-muted-foreground">{helper}</p>}
            {children && <div className="mt-2">{children}</div>}
        </div>
    );
}

function PaginationControls({ meta }: { meta: ContributionCollection['meta'] }) {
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
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/70 bg-white p-4">
            <p className="text-sm text-muted-foreground">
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
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}
