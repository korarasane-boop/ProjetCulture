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
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import {
    Filter,
    RefreshCcw,
    Search,
    ShieldCheck,
    UserCheck2,
    UserCog,
    UsersRound,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';

type SimpleOption = { label: string; value: string | null };
type RoleOption = { id: number; name: string; slug: string };

type UserRecord = {
    id: number;
    name: string;
    email: string;
    status?: string | null;
    role_id?: number | null;
    role_name?: string | null;
    role_slug?: string | null;
    role?: { id: number; name: string; slug: string } | null;
    region?: { id: number; name: string } | null;
    language?: { id: number; name: string } | null;
    requests_count?: number;
    two_factor_enabled: boolean;
    joined_at?: string | null;
};

type PaginationLinks = {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
};

type PaginationMeta = {
    current_page: number;
    from: number | null;
    last_page: number;
    links: Array<{ url: string | null; label: string; active: boolean }>;
    path: string;
    per_page: number;
    to: number | null;
    total: number;
};

type UserCollection = {
    data: UserRecord[];
    links: PaginationLinks;
    meta: PaginationMeta;
};

type UsersPageProps = {
    users: UserCollection;
    filters: { search?: string | null; role?: string | null; status?: string | null; two_factor?: string | null };
    stats: { total: number; active: number; pending_requests: number; two_factor: number };
    roles: RoleOption[];
    statusOptions: SimpleOption[];
    twoFactorOptions: SimpleOption[];
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Tableau de bord', href: dashboard().url },
    { title: 'Utilisateurs', href: adminRoutes.users.index().url },
];

const statusConfig: Record<string, { label: string; className: string }> = {
    actif: { label: 'Actif', className: 'border-emerald-200 text-emerald-700' },
    a_verifier: { label: 'A verifier', className: 'border-amber-200 text-amber-700' },
    suspendu: { label: 'Suspendu', className: 'border-red-200 text-red-700' },
};

export default function AdminUsersIndexPage({ users, filters, stats, roles, statusOptions, twoFactorOptions }: UsersPageProps) {
    const [searchTerm, setSearchTerm] = useState(filters.search ?? '');

    const applyFilters = (payload: Partial<UsersPageProps['filters']>) => {
        const query = {
            ...filters,
            ...payload,
        };

        Object.entries(query).forEach(([key, value]) => {
            if (value === null || value === undefined || value === '') {
                delete query[key as keyof typeof query];
            }
        });

        router.get(adminRoutes.users.index().url, query, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    const submitSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        applyFilters({ search: searchTerm.length ? searchTerm : null });
    };

    const handleSelect = (field: keyof UsersPageProps['filters'], value: string) => {
        applyFilters({ [field]: value || null });
    };

    const resetFilters = () => {
        setSearchTerm('');
        router.get(adminRoutes.users.index().url, {}, { preserveScroll: true, replace: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Utilisateurs" />
            <div className="space-y-8">
                <Card className="border-border/70 shadow-sm">
                    <CardHeader className="gap-3">
                        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                            <div>
                                <CardTitle className="text-2xl font-semibold">Utilisateurs</CardTitle>
                                <CardDescription>Suivez vos administrateurs, moderateurs et auteurs depuis un seul endroit.</CardDescription>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <Button asChild variant="outline" className="border-border/60 text-sm">
                                    <Link href={adminRoutes.contributions.index().url}>
                                        <ShieldCheck className="mr-2 h-4 w-4" /> Valider les roles
                                    </Link>
                                </Button>
                                <Button asChild className="bg-primary text-primary-foreground">
                                    <Link href={dashboard().url}>
                                        Retour au tableau
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <StatsGrid stats={stats} />
                        <FiltersBar
                            searchTerm={searchTerm}
                            onSearchChange={setSearchTerm}
                            onSubmit={submitSearch}
                            onReset={resetFilters}
                            filters={filters}
                            roles={roles}
                            statusOptions={statusOptions}
                            twoFactorOptions={twoFactorOptions}
                            onSelect={handleSelect}
                        />
                    </CardContent>
                </Card>

                <Card className="border-border/70 shadow-sm">
                    <CardContent className="px-0">
                        <UserTable users={users.data} />
                    </CardContent>
                </Card>

                <PaginationControls meta={users.meta} />
            </div>
        </AppLayout>
    );
}

function StatsGrid({ stats }: { stats: UsersPageProps['stats'] }) {
    const items = [
        { label: 'Total', value: stats.total, icon: UsersRound },
        { label: 'Actifs', value: stats.active, icon: UserCheck2 },
        { label: 'Demandes en attente', value: stats.pending_requests, icon: ShieldCheck },
        { label: '2FA active', value: stats.two_factor, icon: UserCog },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => (
                <div key={item.label} className="rounded-2xl border border-border/70 bg-muted/10 p-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl border border-border/50 bg-white p-2 text-primary">
                            <item.icon className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{item.label}</p>
                            <p className="text-2xl font-semibold">{item.value}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

function FiltersBar({
    searchTerm,
    onSearchChange,
    onSubmit,
    onReset,
    filters,
    roles,
    statusOptions,
    twoFactorOptions,
    onSelect,
}: {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onReset: () => void;
    filters: UsersPageProps['filters'];
    roles: RoleOption[];
    statusOptions: SimpleOption[];
    twoFactorOptions: SimpleOption[];
    onSelect: (field: keyof UsersPageProps['filters'], value: string) => void;
}) {
    return (
        <div className="flex flex-col gap-4">
            <form onSubmit={onSubmit} className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={searchTerm}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder="Rechercher par nom ou email"
                        className="pl-9"
                    />
                </div>
                <div className="flex flex-wrap gap-3">
                    <Button type="submit" variant="default" className="gap-2">
                        <Filter className="h-4 w-4" /> Filtrer
                    </Button>
                    <Button type="button" variant="ghost" className="gap-2" onClick={onReset}>
                        <RefreshCcw className="h-4 w-4" /> Reinitialiser
                    </Button>
                </div>
            </form>

            <div className="grid gap-3 md:grid-cols-3">
                <Select value={filters.role ?? ''} onValueChange={(value) => onSelect('role', value)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Par role" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="">Tous les roles</SelectItem>
                        {roles.map((role) => (
                            <SelectItem key={role.id} value={role.slug}>{role.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={filters.status ?? ''} onValueChange={(value) => onSelect('status', value)}>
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

                <Select value={filters.two_factor ?? ''} onValueChange={(value) => onSelect('two_factor', value)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Par 2FA" />
                    </SelectTrigger>
                    <SelectContent>
                        {twoFactorOptions.map((option) => (
                            <SelectItem key={`${option.label}-${option.value ?? 'all'}`} value={option.value ?? ''}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}

function UserTable({ users }: { users: UserRecord[] }) {
    if (!users.length) {
        return (
            <div className="py-10 text-center text-muted-foreground">
                Aucun utilisateur ne correspond a ce filtre.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border/70 text-sm">
                <thead>
                    <tr className="bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
                        <th className="px-6 py-4">Profil</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4">Langue / Region</th>
                        <th className="px-6 py-4">Demandes</th>
                        <th className="px-6 py-4">2FA</th>
                        <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                    {users.map((user) => {
                        const profileUrl = adminRoutes.users.show({ user: user.id }).url;

                        return (
                            <tr key={user.id} className="hover:bg-muted/30">
                                <td className="px-6 py-4">
                                    <div>
                                        <Link
                                            href={profileUrl}
                                            className="font-medium text-foreground underline-offset-4 hover:underline"
                                        >
                                            {user.name}
                                        </Link>
                                        <p className="text-xs text-muted-foreground">{user.email}</p>
                                    </div>
                                    <div className="mt-2 flex flex-wrap items-center gap-2">
                                        <StatusBadge status={user.status} />
                                        <Badge variant="outline" className="border-border/60 text-xs">
                                            Rejoint {formatRelativeDate(user.joined_at)}
                                        </Badge>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <Badge variant="outline" className="border-primary/30 text-primary">
                                        {user.role_name ?? 'Role non defini'}
                                    </Badge>
                                </td>
                                <td className="px-6 py-4 text-sm text-muted-foreground">
                                    <p>{user.language?.name ?? 'Langue inconnue'}</p>
                                    <p>{user.region?.name ?? 'Region inconnue'}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <Badge variant="outline" className="border-border/70 text-xs">
                                        {user.requests_count ?? 0} demande(s)
                                    </Badge>
                                </td>
                                <td className="px-6 py-4">
                                    <TwoFactorChip enabled={user.two_factor_enabled} />
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="sm"
                                        className="border-border/70 text-xs"
                                    >
                                        <Link href={profileUrl}>Voir le profil</Link>
                                    </Button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

function StatusBadge({ status }: { status?: string | null }) {
    if (!status) {
        return (
            <Badge variant="outline" className="border-border/60 text-xs text-muted-foreground">
                Statut inconnu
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
            {enabled ? 'Active' : 'Inactive'}
        </Badge>
    );
}

function PaginationControls({ meta }: { meta: PaginationMeta }) {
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
