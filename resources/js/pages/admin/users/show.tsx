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
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowUpRight, Mail, Phone, ShieldCheck, Sparkles, UserCog } from 'lucide-react';
import { type ComponentType, type FormEvent } from 'react';

type SimpleOption = { label: string; value: string | null };
type RoleOption = { id: number; name: string; slug: string };

type UserDetail = {
    id: number;
    name: string;
    email: string;
    phone?: string | null;
    status?: string | null;
    role_id?: number | null;
    role_name?: string | null;
    role_slug?: string | null;
    role?: { id: number; name: string; slug: string } | null;
    language?: { id: number; name: string } | null;
    region?: { id: number; name: string } | null;
    two_factor_enabled: boolean;
    joined_at?: string | null;
    avatar_url?: string | null;
};

type ContributionRecord = {
    id: number;
    statut: string;
    motivation?: string | null;
    portfolio?: string | null;
    soumise_le?: string | null;
    revue_le?: string | null;
    notes?: string | null;
    role_demande?: { id: number; nom: string } | null;
    relecteur?: { id: number; nom: string } | null;
};

type ActivityRecord = {
    id: number;
    title: string;
    status?: string | null;
    language?: string | null;
    is_premium?: boolean;
    view_count?: number;
    updated_at?: string | null;
    published_at?: string | null;
};

type UserShowPageProps = {
    user: UserDetail;
    metrics: { contents_total: number; contents_published: number; requests_pending: number; requests_total: number };
    requests: ContributionRecord[];
    recentContents: ActivityRecord[];
    roleOptions: RoleOption[];
    statusOptions: SimpleOption[];
};

const statusConfig: Record<string, { label: string; className: string }> = {
    actif: { label: 'Actif', className: 'border-emerald-200 text-emerald-700' },
    a_verifier: { label: 'A verifier', className: 'border-amber-200 text-amber-700' },
    suspendu: { label: 'Suspendu', className: 'border-red-200 text-red-700' },
};

export default function AdminUserShowPage({ user, metrics, requests, recentContents, roleOptions, statusOptions }: UserShowPageProps) {
    const form = useForm({
        role_id: user.role_id ? String(user.role_id) : '',
        status: user.status ?? '',
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Tableau de bord', href: dashboard().url },
        { title: 'Utilisateurs', href: adminRoutes.users.index().url },
        { title: user.name, href: adminRoutes.users.show({ user: user.id }).url },
    ];

    const availableStatuses = statusOptions.filter((option) => option.value !== null);

    const submitUpdate = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.transform((data) => ({
            ...data,
            role_id: data.role_id ? Number(data.role_id) : null,
            status: data.status || null,
        }));

        form.patch(adminRoutes.users.update({ user: user.id }).url, {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Profil - ${user.name}`} />
            <div className="space-y-8">
                <Card className="border-border/70 shadow-sm">
                    <CardHeader className="gap-3">
                        <CardTitle className="text-2xl font-semibold">{user.name}</CardTitle>
                        <CardDescription>Coordonnees essentielles et etat de son role.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-6 lg:grid-cols-3">
                            <div className="space-y-4">
                                <InfoRow label="Email" value={user.email} icon={Mail} />
                                <InfoRow label="Telephone" value={user.phone ?? 'Non renseigne'} icon={Phone} />
                                <InfoRow label="Langue" value={user.language?.name ?? 'Non precise'} />
                                <InfoRow label="Region" value={user.region?.name ?? 'Non precise'} />
                            </div>
                            <div className="space-y-4">
                                <InfoRow label="Role actuel" value={user.role_name ?? 'Aucun role attribue'} icon={UserCog} />
                                <InfoRow label="Date d'inscription" value={formatFullDate(user.joined_at)} />
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Statut</p>
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        <StatusBadge status={user.status} />
                                        <TwoFactorChip enabled={user.two_factor_enabled} />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3 rounded-2xl border border-border/70 bg-muted/10 p-4">
                                <p className="text-sm font-semibold">Resume</p>
                                <p className="text-sm text-muted-foreground">
                                    {metrics.requests_pending} demande(s) en attente — {metrics.contents_published} contenu(s) publies.
                                </p>
                                <Button asChild variant="outline" className="border-border/60 text-xs">
                                    <Link href={adminRoutes.contributions.index({ query: { status: 'en_attente' } }).url}>Consulter les demandes</Link>
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <section className="grid gap-4 lg:grid-cols-3">
                    <Card className="border-border/70 shadow-sm lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Parametres du compte</CardTitle>
                            <CardDescription>Attribuez ou ajustez le role et le statut.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submitUpdate} className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Role</p>
                                    <Select value={form.data.role_id} onValueChange={(value) => form.setData('role_id', value)}>
                                        <SelectTrigger className="mt-2">
                                            <SelectValue placeholder="Choisir un role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="">Aucun</SelectItem>
                                            {roleOptions.map((role) => (
                                                <SelectItem key={role.id} value={String(role.id)}>
                                                    {role.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {form.errors.role_id && (
                                        <p className="mt-1 text-xs text-destructive">{form.errors.role_id}</p>
                                    )}
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Statut</p>
                                    <Select value={form.data.status} onValueChange={(value) => form.setData('status', value)}>
                                        <SelectTrigger className="mt-2">
                                            <SelectValue placeholder="Choisir un statut" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {availableStatuses.map((option) => (
                                                <SelectItem key={option.value ?? 'all'} value={option.value ?? ''}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {form.errors.status && (
                                        <p className="mt-1 text-xs text-destructive">{form.errors.status}</p>
                                    )}
                                </div>
                                <div className="md:col-span-2 flex flex-wrap gap-3">
                                    <Button type="submit" disabled={form.processing} className="gap-2">
                                        <ShieldCheck className="h-4 w-4" /> Enregistrer
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="border-border/70 shadow-sm">
                        <CardHeader>
                            <CardTitle>Chiffres cles</CardTitle>
                            <CardDescription>Cumul d'activites et demandes.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-2">
                                    <span>Total contenus</span>
                                    <strong>{metrics.contents_total}</strong>
                                </li>
                                <li className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-2">
                                    <span>Publies</span>
                                    <strong>{metrics.contents_published}</strong>
                                </li>
                                <li className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-2">
                                    <span>Demandes totales</span>
                                    <strong>{metrics.requests_total}</strong>
                                </li>
                                <li className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-2">
                                    <span>Demandes en attente</span>
                                    <strong>{metrics.requests_pending}</strong>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>
                </section>

                <section className="grid gap-4 lg:grid-cols-2">
                    <Card className="border-border/70 shadow-sm">
                        <CardHeader>
                            <CardTitle>Demandes de role</CardTitle>
                            <CardDescription>Historique recent des validations.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {requests.length > 0 ? (
                                <ul className="space-y-4">
                                    {requests.map((request) => (
                                        <li key={request.id} className="rounded-2xl border border-border/70 p-4">
                                            <div className="flex flex-wrap items-center justify-between gap-3">
                                                <div>
                                                    <p className="font-semibold">{request.role_demande?.nom ?? 'Role non precise'}</p>
                                                    <p className="text-xs text-muted-foreground">Soumise {formatRelativeDate(request.soumise_le)}</p>
                                                </div>
                                                <Badge variant="outline" className={cn('text-xs', statusTone(request.statut))}>
                                                    {statusLabel(request.statut)}
                                                </Badge>
                                            </div>
                                            {request.motivation && (
                                                <p className="mt-2 text-sm text-muted-foreground whitespace-pre-line">{request.motivation}</p>
                                            )}
                                            <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                                                <span>Relecteur: {request.relecteur?.nom ?? 'Non assigne'}</span>
                                                <span>Revise {formatRelativeDate(request.revue_le)}</span>
                                            </div>
                                            {request.portfolio && (
                                                <a
                                                    href={request.portfolio}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-primary"
                                                >
                                                    Consulter le portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                                                </a>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <EmptyState message="Aucune demande recente pour cet utilisateur." />
                            )}
                        </CardContent>
                    </Card>

                    <Card className="border-border/70 shadow-sm">
                        <CardHeader>
                            <CardTitle>Activite editoriale</CardTitle>
                            <CardDescription>Derniers contenus sur lesquels il a travaille.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {recentContents.length > 0 ? (
                                <ul className="space-y-3">
                                    {recentContents.map((content) => (
                                        <li key={content.id} className="rounded-xl border border-border/60 p-3">
                                            <div className="flex items-center justify-between gap-3">
                                                <div>
                                                    <p className="font-medium">{content.title}</p>
                                                    <p className="text-xs text-muted-foreground">{content.language ?? 'Langue inconnue'}</p>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    <StatusBadge status={content.status} />
                                                    {content.is_premium && (
                                                        <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                                                            <Sparkles className="mr-1 h-3 w-3" /> Premium
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                            <p className="mt-2 text-xs text-muted-foreground">
                                                Modifie {formatRelativeDate(content.updated_at)} · {formatNumber(content.view_count ?? 0)} vues
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <EmptyState message="Aucune activite editoriale recente." />
                            )}
                        </CardContent>
                    </Card>
                </section>
            </div>
        </AppLayout>
    );
}

function InfoRow({ label, value, icon: Icon }: { label: string; value: string; icon?: ComponentType<{ className?: string }> }) {
    return (
        <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
            <div className="mt-1 flex items-center gap-2 text-sm font-medium text-foreground">
                {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                <span>{value}</span>
            </div>
        </div>
    );
}

function StatusBadge({ status }: { status?: string | null }) {
    if (!status) {
        return (
            <Badge variant="outline" className="border-border/60 text-xs text-muted-foreground">
                Inconnu
            </Badge>
        );
    }

    const config = statusConfig[status];

    if (!config) {
        return (
            <Badge variant="outline" className="border-border/60 text-xs text-muted-foreground">
                {status}
            </Badge>
        );
    }

    return (
        <Badge variant="outline" className={cn('text-xs', config.className)}>
            {config.label}
        </Badge>
    );
}

function TwoFactorChip({ enabled }: { enabled: boolean }) {
    return (
        <Badge variant={enabled ? 'outline' : 'secondary'} className={cn('text-xs', enabled ? 'border-emerald-300 text-emerald-700' : 'border-border/60 text-muted-foreground')}>
            {enabled ? '2FA active' : '2FA inactive'}
        </Badge>
    );
}

function EmptyState({ message }: { message: string }) {
    return (
        <div className="rounded-2xl border border-dashed border-border/60 bg-muted/20 p-8 text-center text-sm text-muted-foreground">
            {message}
        </div>
    );
}

function statusTone(value: string) {
    switch (value) {
        case 'approuve':
            return 'border-emerald-200 text-emerald-700';
        case 'refuse':
            return 'border-red-200 text-red-700';
        default:
            return 'border-amber-200 text-amber-700';
    }
}

function statusLabel(value: string) {
    switch (value) {
        case 'approuve':
            return 'Approuvee';
        case 'refuse':
            return 'Refusee';
        default:
            return 'En attente';
    }
}

function formatRelativeDate(value?: string | null) {
    if (!value) {
        return 'N/A';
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

function formatNumber(value?: number) {
    return new Intl.NumberFormat('fr-FR').format(value ?? 0);
}
