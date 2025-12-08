<?php

namespace App\Http\Controllers;

use App\Models\Content;
use App\Models\ContributionRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): RedirectResponse|Response
    {
        $user = $request->user()->loadMissing(['role', 'region', 'language']);
        $role = $user->role;

        if (! $role) {
            return redirect()->route('profile.edit');
        }

        return Inertia::render('dashboard', [
            'role' => [
                'name' => $role->name,
                'slug' => $role->slug,
            ],
            'context' => match ($role->slug) {
                'administrateur' => $this->adminContext(),
                'moderateur' => $this->moderatorContext($user->id),
                'auteur' => $this->authorContext($user->id),
                'utilisateur' => $this->basicUserContext($user),
                default => null,
            },
        ]);
    }

    private function basicUserContext(User $user): array
    {
        return [
            'profile' => [
                'name' => $user->name,
                'email' => $user->email,
                'status' => $user->status ?? 'actif',
                'member_since' => optional($user->created_at)->toIso8601String(),
                'language' => $user->language?->name,
                'region' => $user->region?->name,
                'two_factor_enabled' => (bool) $user->two_factor_confirmed_at,
            ],
            'shortcuts' => [
                'profile' => route('profile.edit'),
                'password' => route('user-password.edit'),
                'two_factor' => route('two-factor.show'),
                'contribution' => route('contributions.index'),
            ],
            'contribution' => [
                'can_request' => true,
                'cta' => route('contributions.index'),
            ],
        ];
    }

    private function adminContext(): array
    {
        $status = Content::select('status', DB::raw('count(*) as total'))
            ->groupBy('status')
            ->pluck('total', 'status')
            ->all();

        $statusBreakdown = $this->formatStatuses($status);

        $publishedThisMonth = Content::where('status', 'publie')
            ->whereBetween('published_at', [now()->startOfMonth(), now()])
            ->count();

        $createdLastWeek = Content::whereBetween('created_at', [now()->subDays(7), now()])->count();
        $premiumCount = Content::where('is_premium', true)->count();

        $pendingContributionsQuery = ContributionRequest::query()->where('status', 'en_attente');
        $pendingContributionsTotal = (clone $pendingContributionsQuery)->count();
        $pendingContributions = (clone $pendingContributionsQuery)
            ->with(['user:id,name,email', 'requestedRole:id,name'])
            ->latest()
            ->limit(5)
            ->get()
            ->map(fn ($request) => [
                'id' => $request->id,
                'user_id' => $request->user?->id,
                'applicant' => $request->user?->name,
                'email' => $request->user?->email,
                'role' => $request->requestedRole?->name,
                'status' => $request->status,
                'submitted_at' => optional($request->created_at)->toIso8601String(),
                'motivation' => $request->motivation,
                'portfolio_url' => $request->portfolio_url,
            ])
            ->all();

        $recentContents = Content::query()
            ->with(['author:id,name'])
            ->latest('updated_at')
            ->limit(6)
            ->get()
            ->map(fn ($content) => [
                'id' => $content->id,
                'title' => $content->title,
                'status' => $content->status,
                'author' => $content->author?->name,
                'is_premium' => (bool) $content->is_premium,
                'updated_at' => optional($content->updated_at)->toIso8601String(),
            ])
            ->all();

        $recentUsers = User::query()
            ->with(['role:id,name,slug'])
            ->latest('created_at')
            ->limit(6)
            ->get()
            ->map(fn ($recentUser) => [
                'id' => $recentUser->id,
                'name' => $recentUser->name,
                'email' => $recentUser->email,
                'status' => $recentUser->status,
                'role' => $recentUser->role?->name,
                'role_slug' => $recentUser->role?->slug,
                'joined_at' => optional($recentUser->created_at)->toIso8601String(),
                'two_factor_enabled' => (bool) $recentUser->two_factor_confirmed_at,
            ])
            ->all();

        $totalUsers = User::count();
        $activeUsers = User::where('status', 'actif')->count();
        $usersToFollow = User::where(fn ($query) => $query
            ->whereNull('status')
            ->orWhere('status', '!=', 'actif'))
            ->count();
        $twoFactorEnabled = User::whereNotNull('two_factor_confirmed_at')->count();

        $userOverview = [
            'total' => $totalUsers,
            'active' => $activeUsers,
            'inactive' => $usersToFollow,
            'two_factor' => $twoFactorEnabled,
        ];

        return [
            'summary' => [
                ['label' => 'Contenus publies', 'value' => $statusBreakdown['publie'], 'helper' => 'Visibles sur la plateforme'],
                ['label' => 'En attente', 'value' => $statusBreakdown['en_attente'], 'helper' => 'A valider'],
                ['label' => 'Premium', 'value' => $premiumCount, 'helper' => 'Contenus monetises'],
                ['label' => 'Demandes recues', 'value' => $pendingContributionsTotal, 'helper' => 'Roles a attribuer'],
            ],
            'status_breakdown' => $statusBreakdown,
            'signals' => [
                ['label' => 'Nouvelles publications (mois)', 'value' => $publishedThisMonth],
                ['label' => 'Creations (7 jours)', 'value' => $createdLastWeek],
                ['label' => 'Auteurs actifs', 'value' => $this->countUsersByRole('auteur')],
                ['label' => 'Moderateurs actifs', 'value' => $this->countUsersByRole('moderateur')],
            ],
            'pending_contributions' => [
                'total' => $pendingContributionsTotal,
                'items' => $pendingContributions,
            ],
            'recent_contents' => $recentContents,
            'user_management' => [
                'overview' => $userOverview,
                'recent' => $recentUsers,
            ],
        ];
    }

    private function moderatorContext(int $userId): array
    {
        $pendingQueue = Content::where('status', 'en_attente');
        $pendingCount = (clone $pendingQueue)->count();

        $queueItems = (clone $pendingQueue)
            ->with(['author:id,name', 'language:id,name'])
            ->orderBy('updated_at')
            ->limit(6)
            ->get()
            ->map(fn ($content) => [
                'id' => $content->id,
                'title' => $content->title,
                'author' => $content->author?->name,
                'language' => $content->language?->name,
                'updated_at' => optional($content->updated_at)->toIso8601String(),
            ])
            ->all();

        $validatedThisWeek = Content::where('moderator_id', $userId)
            ->whereNotNull('validated_at')
            ->whereBetween('validated_at', [now()->startOfWeek(), now()])
            ->count();

        $returnedThisWeek = Content::where('moderator_id', $userId)
            ->where('status', 'brouillon')
            ->whereBetween('updated_at', [now()->startOfWeek(), now()])
            ->count();

        $topLanguages = Content::select('language_id', DB::raw('count(*) as total'))
            ->with('language:id,name')
            ->groupBy('language_id')
            ->orderByDesc('total')
            ->limit(5)
            ->get()
            ->map(fn ($row) => [
                'label' => $row->language?->name,
                'total' => (int) $row->total,
            ])
            ->all();

        $recentReviews = Content::where('moderator_id', $userId)
            ->whereNotNull('validated_at')
            ->with(['author:id,name', 'language:id,name'])
            ->orderByDesc('validated_at')
            ->limit(5)
            ->get()
            ->map(fn ($content) => [
                'id' => $content->id,
                'title' => $content->title,
                'author' => $content->author?->name,
                'language' => $content->language?->name,
                'status' => $content->status,
                'validated_at' => optional($content->validated_at)->toIso8601String(),
            ])
            ->all();

        return [
            'summary' => [
                ['label' => 'En file', 'value' => $pendingCount, 'helper' => 'Contenus a reviser'],
                ['label' => 'Valides (semaine)', 'value' => $validatedThisWeek, 'helper' => 'Decisions positives'],
                ['label' => 'Renvois (semaine)', 'value' => $returnedThisWeek, 'helper' => 'Contenus retournes'],
            ],
            'queue' => $queueItems,
            'languages' => $topLanguages,
            'recent_reviews' => $recentReviews,
        ];
    }

    private function authorContext(int $userId): array
    {
        $status = Content::where('author_id', $userId)
            ->select('status', DB::raw('count(*) as total'))
            ->groupBy('status')
            ->pluck('total', 'status')
            ->all();

        $statusBreakdown = $this->formatStatuses($status);

        $premiumCount = Content::where('author_id', $userId)
            ->where('is_premium', true)
            ->count();

        $totalViews = (int) Content::where('author_id', $userId)->sum('view_count');

        $pipeline = Content::where('author_id', $userId)
            ->with(['language:id,name'])
            ->latest('updated_at')
            ->limit(6)
            ->get()
            ->map(fn ($content) => [
                'id' => $content->id,
                'title' => $content->title,
                'status' => $content->status,
                'language' => $content->language?->name,
                'is_premium' => (bool) $content->is_premium,
                'updated_at' => optional($content->updated_at)->toIso8601String(),
            ])
            ->all();

        $spotlight = Content::where('author_id', $userId)
            ->orderByDesc('view_count')
            ->with(['language:id,name'])
            ->first();

        return [
            'summary' => [
                ['label' => 'Publies', 'value' => $statusBreakdown['publie'], 'helper' => 'En production'],
                ['label' => 'En attente', 'value' => $statusBreakdown['en_attente'], 'helper' => 'Chez les moderateurs'],
                ['label' => 'Brouillons', 'value' => $statusBreakdown['brouillon'], 'helper' => 'A finaliser'],
                ['label' => 'Vues cumulees', 'value' => $totalViews, 'helper' => 'Sur vos contenus'],
            ],
            'status_breakdown' => $statusBreakdown,
            'pipeline' => $pipeline,
            'premium' => $premiumCount,
            'spotlight' => $spotlight ? [
                'id' => $spotlight->id,
                'title' => $spotlight->title,
                'language' => $spotlight->language?->name,
                'view_count' => (int) $spotlight->view_count,
                'status' => $spotlight->status,
                'is_premium' => (bool) $spotlight->is_premium,
                'updated_at' => optional($spotlight->updated_at)->toIso8601String(),
            ] : null,
        ];
    }

    private function formatStatuses(array $status): array
    {
        return [
            'brouillon' => (int) ($status['brouillon'] ?? 0),
            'en_attente' => (int) ($status['en_attente'] ?? 0),
            'publie' => (int) ($status['publie'] ?? 0),
            'archive' => (int) ($status['archive'] ?? 0),
        ];
    }

    private function countUsersByRole(string $slug): int
    {
        return User::whereHas('role', fn ($query) => $query->where('slug', $slug))->count();
    }
}
