import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import adminRoutes from '@/routes/admin';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Inbox, ShieldCheck, Sparkles, Star, UsersRound } from 'lucide-react';

type RoleSlug = 'administrateur' | 'moderateur' | 'auteur' | 'utilisateur';

type SummaryCard = { label: string; value: number; helper?: string };
type StatusBreakdown = Record<'brouillon' | 'en_attente' | 'publie' | 'archive', number>;
type ContributionItem = {
    id: number;
    user_id?: number | null;
    applicant?: string | null;
    email?: string | null;
    role?: string | null;
    status?: string | null;
    submitted_at?: string | null;
    motivation?: string | null;
    portfolio_url?: string | null;
};
type ActivityItem = {
    id: number;
    title: string;
    status?: string;
    author?: string | null;
    language?: string | null;
    is_premium?: boolean;
    updated_at?: string | null;
    validated_at?: string | null;
    view_count?: number;
};
type BasicUserProfile = {
    name: string;
    email: string;
    status?: string | null;
    member_since?: string | null;
    language?: string | null;
    region?: string | null;
    two_factor_enabled: boolean;
};
type BasicUserShortcuts = {
    profile: string;
    password: string;
    two_factor: string;
    contribution: string;
};
type BasicUserContribution = {
    can_request: boolean;
    cta: string;
};
type BasicUserDashboardData = {
    profile: BasicUserProfile;
    shortcuts: BasicUserShortcuts;
    contribution: BasicUserContribution;
};
type UserSnapshot = {
    id: number;
    name: string;
    email: string;
    role?: string | null;
    role_slug?: string | null;
    status?: string | null;
    joined_at?: string | null;
    two_factor_enabled: boolean;
};
type UserOverview = {
    total: number;
    active: number;
    inactive: number;
    two_factor: number;
};

type AdminDashboardData = {
    summary: SummaryCard[];
    status_breakdown: StatusBreakdown;
    signals: SummaryCard[];
    pending_contributions: { total: number; items: ContributionItem[] };
    recent_contents: ActivityItem[];
    user_management: { overview: UserOverview; recent: UserSnapshot[] };
};

type ModeratorDashboardData = {
    summary: SummaryCard[];
    queue: Array<{ id: number; title: string; author?: string | null; language?: string | null; updated_at?: string | null }>;
    languages: Array<{ label?: string | null; total: number }>;
    recent_reviews: ActivityItem[];
};

type AuthorDashboardData = {
    summary: SummaryCard[];
    status_breakdown: StatusBreakdown;
    pipeline: ActivityItem[];
    premium: number;
    spotlight: ActivityItem | null;
};

type DashboardProps = {
    role: { name: string; slug: RoleSlug } | null;
    context: AdminDashboardData | ModeratorDashboardData | AuthorDashboardData | BasicUserDashboardData | null;
};

const numberFormatter = new Intl.NumberFormat('fr-FR');
const cardSurface = 'border-border/80 bg-[#5b1a2a] shadow-sm text-white';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Tableau de bord',
        href: dashboard().url,
    },
];

export default function Dashboard({ role, context }: DashboardProps) {
    const { auth } = usePage<SharedData>().props;
    const roleSlug = (role?.slug ?? auth.user.role?.slug) as RoleSlug | undefined;
    const roleName = role?.name ?? auth.user.role?.name ?? 'Profil';
    const userName = auth.user.name;
    const breadcrumbTrail = role?.name
        ? [...breadcrumbs, { title: role.name, href: dashboard().url }]
        : breadcrumbs;

    return (
        <AppLayout breadcrumbs={breadcrumbTrail}>
            <Head title={`Tableau - ${roleName}`} />
            <div className="space-y-10 rounded-3xl bg-white p-6 text-primary shadow-lg ring-1 ring-border/60 lg:p-8">
                <Hero roleName={roleName} userName={userName} subtitle={heroSubtitle(roleSlug)} />
                {renderDashboard(roleSlug, context, userName)}
            </div>
        </AppLayout>
    );
}

function renderDashboard(
    roleSlug: RoleSlug | undefined,
    context: DashboardProps['context'],
    userName: string,
) {
    if (!roleSlug || !context) {
        return (
            <Card className={cardSurface}>
                <CardHeader>
                    <CardTitle>Configuration du tableau</CardTitle>
                    <CardDescription className="text-white/70">
                        Aucune information personnalisee n'est disponible pour le moment.
                    </CardDescription>
                </CardHeader>
            </Card>
        );
    }

    switch (roleSlug) {
        case 'administrateur':
            return <AdminDashboard data={context as AdminDashboardData} />;
        case 'moderateur':
            return <ModeratorDashboard data={context as ModeratorDashboardData} userName={userName} />;
        case 'auteur':
            return <AuthorDashboard data={context as AuthorDashboardData} />;
        case 'utilisateur':
            return <BasicUserDashboard data={context as BasicUserDashboardData} userName={userName} />;
        default:
            return null;
    }
}

function Hero({ roleName, userName, subtitle }: { roleName: string; userName: string; subtitle: string }) {
    const firstName = userName.split(' ')[0] ?? userName;

    return (
        <Card className="border-none bg-[#5b1a2a] text-white shadow-md">
            <CardHeader className="gap-3">
                <Badge variant="outline" className="w-fit border-white/60 text-white uppercase tracking-wide">
                    {roleName}
                </Badge>
                <CardTitle className="text-2xl font-semibold text-white">
                    Bonjour {firstName}
                </CardTitle>
                <CardDescription className="text-base text-white/80">{subtitle}</CardDescription>
            </CardHeader>
        </Card>
    );
}

function BasicUserDashboard({ data, userName }: { data: BasicUserDashboardData; userName: string }) {
    const profileItems = [
        { label: 'Nom complet', value: data.profile.name },
        { label: 'Email', value: data.profile.email },
        { label: 'Statut', value: data.profile.status ?? 'actif' },
        {
            label: 'Membre depuis',
            value: data.profile.member_since ? formatRelativeDate(data.profile.member_since) : 'Non defini',
        },
        { label: 'Langue', value: data.profile.language ?? 'Non precise' },
        { label: 'Region', value: data.profile.region ?? 'Non precise' },
    ];

    return (
        <div className="space-y-8">
            <Card className="border-border/70 bg-white text-foreground shadow-sm">
                <CardHeader>
                    <CardTitle className="text-xl font-semibold">Votre profil</CardTitle>
                    <CardDescription>Informations essentielles liees au compte de {userName}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                        {profileItems.map((item) => (
                            <div key={item.label} className="rounded-2xl border border-border/60 bg-muted/10 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    {item.label}
                                </p>
                                <p className="mt-1 text-sm font-medium text-foreground">{item.value}</p>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <section className="grid gap-4 lg:grid-cols-3">
                <Card className="border-border/70 bg-white shadow-sm lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Actions rapides</CardTitle>
                        <CardDescription>Accedez directement aux reglages de votre compte</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <Button asChild variant="outline" className="justify-start border-border/60">
                                <Link href={data.shortcuts.profile}>Mettre a jour le profil</Link>
                            </Button>
                            <Button asChild variant="outline" className="justify-start border-border/60">
                                <Link href={data.shortcuts.password}>Modifier le mot de passe</Link>
                            </Button>
                            <Button asChild variant="outline" className="justify-start border-border/60">
                                <Link href={data.shortcuts.two_factor}>Activer la double authentification</Link>
                            </Button>
                            <Button asChild variant="outline" className="justify-start border-border/60">
                                <Link href={data.shortcuts.contribution}>Voir mes demandes</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-border/70 bg-white shadow-sm">
                    <CardHeader>
                        <CardTitle>Securite</CardTitle>
                        <CardDescription>Etat de la double authentification</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-2xl border border-border/50 bg-muted/20 p-4">
                            <p className="text-sm font-medium text-foreground">
                                {data.profile.two_factor_enabled ? 'Double authentification activee' : 'Double authentification inactive'}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {data.profile.two_factor_enabled
                                    ? 'Vous protege contre les connexions non autorisees.'
                                    : 'Activez-la pour renforcer la protection de votre compte.'}
                            </p>
                            <Button
                                asChild
                                size="sm"
                                className="mt-3 w-full"
                                variant={data.profile.two_factor_enabled ? 'outline' : 'default'}
                            >
                                <Link href={data.shortcuts.two_factor}>
                                    {data.profile.two_factor_enabled ? 'Gerer les codes' : 'Activer maintenant'}
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </section>

            <Card className="border-none bg-[#5b1a2a] text-white shadow-md">
                <CardHeader>
                    <CardTitle>Envie de contribuer ?</CardTitle>
                    <CardDescription className="text-white/80">
                        Soumettez une demande pour devenir auteur ou rejoindre l'equipe editoriale.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button
                        asChild
                        className="bg-white text-[#5b1a2a] hover:bg-white/90"
                        disabled={!data.contribution.can_request}
                    >
                        <Link href={data.contribution.cta}>Ouvrir le formulaire</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

function AdminDashboard({ data }: { data: AdminDashboardData }) {
    return (
        <div className="space-y-8">
            <SummaryGrid cards={data.summary} />

            <UserManagementSection management={data.user_management} />

            <section id="monitoring" className="grid gap-4 lg:grid-cols-2">
                <StatusCard
                    title="Etat des contenus"
                    description="Vue rapide des statuts publies, en attente ou archives"
                    status={data.status_breakdown}
                />
                <Card className={cardSurface}>
                    <CardHeader>
                        <CardTitle className="text-white">Signalements cles</CardTitle>
                        <CardDescription className="text-white/70">Indicateurs consolides sur les 7 derniers jours</CardDescription>
                    </CardHeader>
                    <CardContent className="text-white">
                        <ul className="space-y-3">
                            {data.signals.map((signal) => (
                                <li key={signal.label} className="flex items-center justify-between rounded-lg border border-border/70 px-4 py-3">
                                    <div>
                                        <p className="font-medium text-white">{signal.label}</p>
                                        {signal.helper && (
                                            <p className="text-sm text-white/70">{signal.helper}</p>
                                        )}
                                    </div>
                                    <span className="text-lg font-semibold">{formatNumber(signal.value)}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </section>

            <section id="contributions" className="grid gap-4 xl:grid-cols-2">
                <ContributionRequestsCard pending={data.pending_contributions} />

                <Card id="activite" className={cardSurface}>
                    <CardHeader>
                        <CardTitle className="text-white">Flux de contenus</CardTitle>
                        <CardDescription className="text-white/70">Derniers elements touches par l'equipe</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {data.recent_contents.length > 0 ? (
                            <ul className="space-y-3">
                                {data.recent_contents.map((item) => (
                                    <li key={item.id} className="rounded-lg border border-border/70 px-4 py-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <div>
                                                <p className="font-medium text-white">{item.title}</p>
                                                <p className="text-sm text-white/70">
                                                    {item.author ?? 'Auteur inconnu'}
                                                </p>
                                            </div>
                                            <div className="flex flex-wrap items-center justify-end gap-2">
                                                <StatusBadge status={item.status} />
                                                {item.is_premium && (
                                                    <Badge variant="outline" className="border-white/60 text-white">
                                                        <Sparkles className="mr-1 h-3 w-3" /> Premium
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>
                                        <p className="mt-1 text-xs text-white/60">
                                            Modifie {formatRelativeDate(item.updated_at)}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <EmptyState message="Aucune activite recente." />
                        )}
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}

function UserManagementSection({ management }: { management: AdminDashboardData['user_management'] }) {
    return (
        <section id="users" className="grid gap-4 xl:grid-cols-3">
            <Card className={cn(cardSurface, 'xl:col-span-2')}>
                <CardHeader className="gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="rounded-2xl border border-white/40 bg-white/10 p-2 text-white">
                                <UsersRound className="h-5 w-5" />
                            </div>
                            <div>
                                <CardTitle className="text-white">Gestion des utilisateurs</CardTitle>
                                <CardDescription className="text-white/70">
                                    Nouvelles arrivees et roles attribues recemment
                                </CardDescription>
                            </div>
                        </div>
                        <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="border-white/60 text-white hover:bg-white/10"
                        >
                            <Link href={adminRoutes.users.index().url}>Tout voir</Link>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {management.recent.length > 0 ? (
                        <ul className="space-y-3">
                            {management.recent.map((user) => (
                                <li key={user.id} className="rounded-lg border border-border/70 px-4 py-3">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <Link
                                                href={adminRoutes.users.show({ user: user.id }).url}
                                                className="font-semibold text-white underline-offset-4 hover:underline"
                                            >
                                                {user.name}
                                            </Link>
                                            <a
                                                href={`mailto:${user.email}`}
                                                className="text-sm text-white/70 underline-offset-4 hover:underline"
                                            >
                                                {user.email}
                                            </a>
                                        </div>
                                        <Badge variant="outline" className="border-white/50 text-white">
                                            {user.role ?? 'Role non defini'}
                                        </Badge>
                                    </div>
                                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-white/70">
                                        <span className="rounded-full border border-white/30 px-2 py-0.5 uppercase tracking-wide">
                                            {user.status ?? 'Statut inconnu'}
                                        </span>
                                        <span>Inscrit {formatRelativeDate(user.joined_at)}</span>
                                        <span className={cn(user.two_factor_enabled ? 'text-emerald-200' : 'text-white/60')}>
                                            {user.two_factor_enabled ? '2FA actif' : '2FA inactif'}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <EmptyState message="Aucun nouvel utilisateur enregistre recemment." />
                    )}
                </CardContent>
            </Card>

            <Card className={cardSurface}>
                <CardHeader>
                    <CardTitle className="text-white">Vue d'ensemble</CardTitle>
                    <CardDescription className="text-white/70">Instantane de la base utilisateurs</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        <li className="flex items-center justify-between rounded-lg border border-border/70 px-4 py-3">
                            <span>Total inscrits</span>
                            <span className="text-lg font-semibold">{formatNumber(management.overview.total)}</span>
                        </li>
                        <li className="flex items-center justify-between rounded-lg border border-border/70 px-4 py-3">
                            <span>Utilisateurs actifs</span>
                            <span className="text-lg font-semibold">{formatNumber(management.overview.active)}</span>
                        </li>
                        <li className="flex items-center justify-between rounded-lg border border-border/70 px-4 py-3">
                            <span>Utilisateurs a suivre</span>
                            <span className="text-lg font-semibold">{formatNumber(management.overview.inactive)}</span>
                        </li>
                        <li className="flex items-center justify-between rounded-lg border border-border/70 px-4 py-3">
                            <span>2FA active</span>
                            <span className="text-lg font-semibold">{formatNumber(management.overview.two_factor)}</span>
                        </li>
                    </ul>
                </CardContent>
            </Card>
        </section>
    );
}

function ContributionRequestsCard({ pending }: { pending: AdminDashboardData['pending_contributions'] }) {
    return (
        <Card className={cardSurface}>
            <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <CardTitle className="text-white">Demandes de contribution</CardTitle>
                    <CardDescription className="text-white/70">
                        {pending.total > 0 ? `${pending.total} demande(s) a examiner` : 'Aucune nouvelle demande'}
                    </CardDescription>
                </div>
                <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-white/60 text-white hover:bg-white/10"
                >
                    <Link href={adminRoutes.contributions.index().url}>Tout voir</Link>
                </Button>
            </CardHeader>
            <CardContent>
                {pending.items.length > 0 ? (
                    <ul className="space-y-4">
                        {pending.items.map((item) => (
                            <ContributionRequestItem key={item.id} item={item} />
                        ))}
                    </ul>
                ) : (
                    <EmptyState message="Pas de demande en attente." />
                )}
            </CardContent>
        </Card>
    );
}

function ContributionRequestItem({ item }: { item: ContributionItem }) {
    const form = useForm({
        review_notes: '',
        status: '' as 'approuve' | 'refuse' | '',
    });

    const profileUrl = item.user_id
        ? adminRoutes.users.show({ user: item.user_id }).url
        : null;

    const submitDecision = (decision: 'approuve' | 'refuse') => {
        form.transform((data) => ({
            ...data,
            status: decision,
        }));

        form.patch(adminRoutes.contributions.update({ contributionRequest: item.id }).url, {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <li className="rounded-2xl border border-border/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    {profileUrl ? (
                        <Link
                            href={profileUrl}
                            className="font-semibold text-white underline-offset-4 hover:underline"
                        >
                            {item.applicant ?? 'Candidat inconnu'}
                        </Link>
                    ) : (
                        <p className="font-semibold text-white">{item.applicant ?? 'Candidat inconnu'}</p>
                    )}
                    <p className="text-sm text-white/70">{item.email ?? 'Email manquant'}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="border-white/60 text-white">
                        {item.role ?? 'Role non precise'}
                    </Badge>
                    <span className="text-xs text-white/70">{formatRelativeDate(item.submitted_at)}</span>
                </div>
            </div>
            {item.motivation && (
                <p className="mt-3 text-sm text-white/80">{item.motivation}</p>
            )}
            {item.portfolio_url && (
                <a
                    href={item.portfolio_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex text-sm font-medium text-white underline-offset-4 hover:underline"
                >
                    Consulter le portfolio
                </a>
            )}
            <label className="mt-3 block text-xs font-medium uppercase tracking-wide text-white/70">
                Notes internes
                <textarea
                    className="mt-1 w-full rounded-lg border border-white/30 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
                    rows={3}
                    value={form.data.review_notes}
                    onChange={(event) => form.setData('review_notes', event.target.value)}
                    placeholder="Ajoutez un retour ou une consigne"
                />
            </label>
            {form.errors.review_notes && (
                <p className="mt-1 text-xs text-red-200">{form.errors.review_notes}</p>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-2">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="border border-transparent text-white/80 hover:bg-white/10"
                    disabled={form.processing}
                    onClick={() => submitDecision('refuse')}
                >
                    Refuser
                </Button>
                <Button
                    type="button"
                    size="sm"
                    className="bg-white text-[#5b1a2a] hover:bg-white/90"
                    disabled={form.processing}
                    onClick={() => submitDecision('approuve')}
                >
                    Approuver
                </Button>
                {profileUrl && (
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="border-white/50 text-white"
                        asChild
                    >
                        <Link href={profileUrl}>Voir le profil</Link>
                    </Button>
                )}
            </div>
        </li>
    );
}

function ModeratorDashboard({ data, userName }: { data: ModeratorDashboardData; userName: string }) {
    return (
        <div className="space-y-8">
            <SummaryGrid cards={data.summary} />

            <section id="file" className="grid gap-4 xl:grid-cols-3">
                <Card className={cn(cardSurface, 'xl:col-span-2')}>
                    <CardHeader>
                        <CardTitle className="text-white">File de moderation</CardTitle>
                        <CardDescription className="text-white/70">Concentrez-vous sur les elements les plus anciens</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {data.queue.length > 0 ? (
                            <ul className="space-y-3">
                                {data.queue.map((item) => (
                                    <li key={item.id} className="rounded-lg border border-border/70 px-4 py-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <div>
                                                <p className="font-medium text-white">{item.title}</p>
                                                <p className="text-sm text-white/70">
                                                    {item.author ?? 'Auteur inconnu'} - {item.language ?? 'Langue inconnue'}
                                                </p>
                                            </div>
                                            <Badge variant="outline" className="border-white/60 text-white">
                                                <Inbox className="mr-1 h-3 w-3" /> Relecture
                                            </Badge>
                                        </div>
                                        <p className="mt-1 text-xs text-white/60">
                                            Mise a jour {formatRelativeDate(item.updated_at)}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <EmptyState message="La file est vide. Profitez-en pour verifier les langues ou la qualite." />
                        )}
                    </CardContent>
                </Card>
                <Card className={cardSurface}>
                    <CardHeader>
                        <CardTitle className="text-white">Langues les plus actives</CardTitle>
                        <CardDescription className="text-white/70">Classement base sur les contenus en cours</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {data.languages.length > 0 ? (
                            <ul className="space-y-3">
                                {data.languages.map((language, index) => (
                                    <li key={`${language.label}-${index}`} className="flex items-center justify-between rounded-md border border-dashed border-border/70 px-4 py-3">
                                        <span className="font-medium">
                                            {language.label ?? 'Non defini'}
                                        </span>
                                        <span className="text-sm text-white/70">
                                            {formatNumber(language.total)} contenu(s)
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <EmptyState message="Pas encore de donnees linguistiques." />
                        )}
                    </CardContent>
                </Card>
            </section>

            <section id="historique">
                <Card className={cardSurface}>
                    <CardHeader>
                        <CardTitle className="text-white">Historique des validations</CardTitle>
                        <CardDescription className="text-white/70">Suivi des dernieres decisions enregistrees par {userName}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {data.recent_reviews.length > 0 ? (
                            <ul className="space-y-3">
                                {data.recent_reviews.map((item) => (
                                    <li key={item.id} className="rounded-lg border border-border/70 px-4 py-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <div>
                                                <p className="font-medium text-white">{item.title}</p>
                                                <p className="text-sm text-white/70">
                                                    {item.author ?? 'Auteur inconnu'} - {item.language ?? 'Langue inconnue'}
                                                </p>
                                            </div>
                                            <StatusBadge status={item.status} />
                                        </div>
                                        <p className="mt-1 text-xs text-white/60">
                                            Validation {formatRelativeDate(item.validated_at)}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <EmptyState message="Aucune validation recente." />
                        )}
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}

function AuthorDashboard({ data }: { data: AuthorDashboardData }) {
    return (
        <div className="space-y-8">
            <SummaryGrid cards={data.summary} />

            <section id="statuts" className="grid gap-4 lg:grid-cols-2">
                <StatusCard
                    title="Vos statuts"
                    description="Repartissez vos efforts entre brouillons, attentes et publications"
                    status={data.status_breakdown}
                />
                <Card className={cardSurface}>
                    <CardHeader>
                        <CardTitle className="text-white">Contenus premium</CardTitle>
                        <CardDescription className="text-white/70">Vos pieces monetisees actuellement actives</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-xl border border-primary/30 bg-primary p-6 text-center text-white shadow-inner">
                            <p className="text-4xl font-semibold text-white">{formatNumber(data.premium)}</p>
                            <p className="text-sm text-white/80">contenu(s) premium en ligne</p>
                        </div>
                    </CardContent>
                </Card>
            </section>

            <section id="pipeline" className="grid gap-4 xl:grid-cols-3">
                <Card className={cn(cardSurface, 'xl:col-span-2')}>
                    <CardHeader>
                        <CardTitle className="text-white">Pipeline editorial</CardTitle>
                        <CardDescription className="text-white/70">Derniers contenus travailles</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {data.pipeline.length > 0 ? (
                            <ul className="space-y-3">
                                {data.pipeline.map((item) => (
                                    <li key={item.id} className="rounded-lg border border-border/70 px-4 py-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <div>
                                                <p className="font-medium text-white">{item.title}</p>
                                                <p className="text-sm text-white">
                                                    {item.language ?? 'Langue inconnue'}
                                                </p>
                                            </div>
                                            <div className="flex flex-wrap items-center justify-end gap-2">
                                                <StatusBadge status={item.status} />
                                                {item.is_premium && (
                                                    <Badge variant="outline" className="border-white/60 text-white">
                                                        <ShieldCheck className="mr-1 h-3 w-3" /> Premium
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Mis a jour {formatRelativeDate(item.updated_at)}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <EmptyState message="Commencez un nouveau brouillon pour alimenter votre pipeline." />
                        )}
                    </CardContent>
                </Card>
                <Card id="spotlight" className={cardSurface}>
                    <CardHeader>
                        <CardTitle className="text-white">Spotlight</CardTitle>
                        <CardDescription className="text-white/70">Contenu qui performe le mieux</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {data.spotlight ? (
                            <div className="rounded-xl border border-primary/30 bg-primary p-5 text-white shadow-inner">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-white/80">{data.spotlight.language ?? 'Langue inconnue'}</p>
                                    <Badge variant="outline" className="border-white/60 text-white">
                                        <Star className="mr-1 h-3 w-3" /> En avant
                                    </Badge>
                                </div>
                                <p className="mt-3 text-lg font-semibold text-white">{data.spotlight.title}</p>
                                <div className="mt-4 flex items-center justify-between text-sm text-white/80">
                                    <span>{formatNumber(data.spotlight.view_count ?? 0)} vues</span>
                                    <span>{formatRelativeDate(data.spotlight.updated_at)}</span>
                                </div>
                            </div>
                        ) : (
                            <EmptyState message="Publiez un contenu pour alimenter le spotlight." />
                        )}
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}

function SummaryGrid({ cards }: { cards: SummaryCard[] }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => (
                <Card key={card.label} className={cardSurface}>
                    <CardHeader className="pb-2">
                        <CardDescription className="text-white/70">{card.label}</CardDescription>
                        <CardTitle className="text-3xl font-semibold text-white">
                            {formatNumber(card.value)}
                        </CardTitle>
                    </CardHeader>
                    {card.helper && (
                        <CardContent className="pt-0">
                            <p className="text-sm text-white/70">{card.helper}</p>
                        </CardContent>
                    )}
                </Card>
            ))}
        </div>
    );
}

function StatusCard({
    title,
    description,
    status,
}: {
    title: string;
    description: string;
    status: StatusBreakdown;
}) {
    const total = Object.values(status).reduce((sum, value) => sum + value, 0);
    const ordering: Array<keyof StatusBreakdown> = ['publie', 'en_attente', 'brouillon', 'archive'];

    return (
        <Card className={cardSurface}>
            <CardHeader>
                <CardTitle className="text-white">{title}</CardTitle>
                <CardDescription className="text-white/70">{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {ordering.map((key) => {
                        const value = status[key];
                        const percent = total ? (value / total) * 100 : 0;

                        return (
                            <li key={key} className="space-y-1">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="font-medium">{statusMetadata[key].label}</span>
                                    <span className="text-white/70">
                                        {formatNumber(value)}{' '}
                                        <span className="ml-1 text-xs">({Math.round(percent)}%)</span>
                                    </span>
                                </div>
                                <div className="h-2 rounded-full bg-primary/10">
                                    <div
                                        className={cn('h-full rounded-full transition-all', statusMetadata[key].bar)}
                                        style={{ width: `${percent}%` }}
                                    ></div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </CardContent>
        </Card>
    );
}

function StatusBadge({ status }: { status?: string }) {
    if (!status) {
        return null;
    }

    const config = statusBadgeStyles[status as keyof typeof statusBadgeStyles];

    if (!config) {
        return null;
    }

    return (
        <Badge variant="outline" className={cn('text-[11px]', config.className)}>
            {config.label}
        </Badge>
    );
}

function EmptyState({ message }: { message: string }) {
    return <p className="text-sm text-white/70">{message}</p>;
}

function heroSubtitle(role?: RoleSlug) {
    switch (role) {
        case 'administrateur':
            return 'Pilotez les flux editoriaux et repartissez les efforts de moderation.';
        case 'moderateur':
            return 'Gerez la file de validation et assurez la qualite des contenus.';
        case 'auteur':
            return 'Gardez un oeil sur vos brouillons, attentes et performances premium.';
        case 'utilisateur':
            return 'Gerez votre profil et demandez un role de contribution quand vous etes pret.';
        default:
            return 'Visualisez votre activite et vos prochaines actions.';
    }
}

function formatNumber(value?: number) {
    return numberFormatter.format(value ?? 0);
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

const statusMetadata: Record<keyof StatusBreakdown, { label: string; bar: string }> = {
    publie: {
        label: 'Publies',
        bar: 'bg-emerald-500',
    },
    en_attente: {
        label: 'En attente',
        bar: 'bg-blue-500',
    },
    brouillon: {
        label: 'Brouillons',
        bar: 'bg-amber-500',
    },
    archive: {
        label: 'Archives',
        bar: 'bg-neutral-400',
    },
};

const statusBadgeStyles: Record<keyof StatusBreakdown, { label: string; className: string }> = {
    publie: {
        label: 'Publie',
        className: 'border-emerald-200 text-emerald-700 dark:border-emerald-500/40 dark:text-emerald-100',
    },
    en_attente: {
        label: 'En attente',
        className: 'border-blue-200 text-blue-700 dark:border-blue-500/40 dark:text-blue-100',
    },
    brouillon: {
        label: 'Brouillon',
        className: 'border-amber-200 text-amber-700 dark:border-amber-500/40 dark:text-amber-100',
    },
    archive: {
        label: 'Archive',
        className: 'border-neutral-200 text-neutral-700 dark:border-neutral-700 dark:text-neutral-200',
    },
};
