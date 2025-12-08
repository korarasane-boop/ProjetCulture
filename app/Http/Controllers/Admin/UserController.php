<?php

namespace App\Http\Controllers\Admin;

use Illuminate\Http\{JsonResponse, RedirectResponse, Request};
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Validation\Rule;
use App\Http\Controllers\Controller;
use App\Http\Resources\{ContributionRequestResource, UserResource};
use App\Models\{ContributionRequest, Role, User};
use Inertia\{Inertia, Response};

class UserController extends Controller
{
    /**
     * Display a listing of the users.
     */
    public function index(Request $request): Response|AnonymousResourceCollection
    {
        $isInertia = (bool) $request->header('X-Inertia');

        $filters = [
            'search' => $request->input('search'),
            'role' => $request->input('role'),
            'status' => $request->input('status'),
            'two_factor' => $request->input('two_factor'),
        ];

        $users = User::query()
            ->with(['role:id,name,slug', 'region:id,name', 'language:id,name'])
            ->withCount('contributionRequests')
            ->when($filters['search'], function ($query, $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('first_name', 'like', "%{$search}%")
                        ->orWhere('last_name', 'like', "%{$search}%");
                });
            })
            ->when($filters['role'], function ($query, $role) {
                $query->whereHas('role', function ($subQuery) use ($role) {
                    $subQuery->where(function ($condition) use ($role) {
                        $condition
                            ->where('slug', $role)
                            ->orWhere('id', $role);
                    });
                });
            })
            ->when($filters['status'], fn ($query, $status) => $query->where('status', $status))
            ->when($filters['two_factor'] === 'enabled', fn ($query) => $query->whereNotNull('two_factor_confirmed_at'))
            ->when($filters['two_factor'] === 'disabled', fn ($query) => $query->whereNull('two_factor_confirmed_at'))
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 20))
            ->withQueryString();

        if ($request->expectsJson() && ! $isInertia) {
            return UserResource::collection($users);
        }

        $stats = [
            'total' => User::count(),
            'active' => User::where('status', 'actif')->count(),
            'pending_requests' => ContributionRequest::where('status', 'en_attente')->count(),
            'two_factor' => User::whereNotNull('two_factor_confirmed_at')->count(),
        ];

        return Inertia::render('admin/users/index', [
            'filters' => $filters,
            'users' => UserResource::collection($users)->response()->getData(true),
            'roles' => Role::select('id', 'name', 'slug')->orderBy('name')->get(),
            'stats' => $stats,
            'statusOptions' => $this->statusOptions(),
            'twoFactorOptions' => $this->twoFactorOptions(),
        ]);
    }

    /**
     * Display a single user profile for administration purposes.
     */
    public function show(Request $request, User $user): Response|JsonResponse
    {
        $isInertia = (bool) $request->header('X-Inertia');

        $user->load(['role:id,name,slug', 'region:id,name', 'language:id,name']);

        $requestsQuery = $user->contributionRequests()
            ->with(['requestedRole:id,name', 'reviewer:id,name'])
            ->latest();

        $recentRequests = (clone $requestsQuery)
            ->limit(10)
            ->get();

        $pendingRequests = (clone $requestsQuery)->where('status', 'en_attente')->count();
        $requestsTotal = (clone $requestsQuery)->count();

        $contentsQuery = $user->authoredContents()
            ->with('language:id,name')
            ->latest('updated_at');

        $recentContents = (clone $contentsQuery)
            ->limit(6)
            ->get()
            ->map(fn ($content) => [
                'id' => $content->id,
                'title' => $content->title,
                'status' => $content->status,
                'language' => $content->language?->name,
                'is_premium' => (bool) $content->is_premium,
                'view_count' => (int) $content->view_count,
                'updated_at' => optional($content->updated_at)->toIso8601String(),
                'published_at' => optional($content->published_at)->toIso8601String(),
            ]);

        $metrics = [
            'contents_total' => (clone $contentsQuery)->count(),
            'contents_published' => $user->authoredContents()->where('status', 'publie')->count(),
            'requests_pending' => $pendingRequests,
            'requests_total' => $requestsTotal,
        ];

        $payload = [
            'user' => UserResource::make($user),
            'metrics' => $metrics,
            'requests' => ContributionRequestResource::collection($recentRequests)->resolve(),
            'recentContents' => $recentContents,
            'roleOptions' => Role::select('id', 'name', 'slug')->orderBy('name')->get(),
            'statusOptions' => $this->statusOptions(),
        ];

        if ($request->expectsJson() && ! $isInertia) {
            return response()->json($payload);
        }

        return Inertia::render('admin/users/show', $payload);
    }

    /**
     * Update a user role or status.
     */
    public function update(Request $request, User $user): RedirectResponse|UserResource
    {
        $data = $request->validate([
            'role_id' => ['nullable', 'exists:roles,id'],
            'status' => ['nullable', Rule::in(collect($this->statusOptions())->pluck('value')->filter()->all())],
        ]);

        $payload = [];

        if (array_key_exists('role_id', $data)) {
            $payload['role_id'] = $data['role_id'];
        }

        if (array_key_exists('status', $data)) {
            $payload['status'] = $data['status'];
        }

        if ($payload !== []) {
            $user->fill($payload)->save();
        }

        $user->refresh()->load(['role:id,name,slug', 'region:id,name', 'language:id,name']);

        if ($request->expectsJson()) {
            return UserResource::make($user);
        }

        return redirect()
            ->back()
            ->with('flash.banner', 'Utilisateur mis a jour.');
    }

    /**
     * @return array<int, array{label: string, value: string|null}>
     */
    private function statusOptions(): array
    {
        return [
            ['label' => 'Tous', 'value' => null],
            ['label' => 'Actif', 'value' => 'actif'],
            ['label' => 'A verifier', 'value' => 'a_verifier'],
            ['label' => 'Suspendu', 'value' => 'suspendu'],
        ];
    }

    /**
     * @return array<int, array{label: string, value: string|null}>
     */
    private function twoFactorOptions(): array
    {
        return [
            ['label' => 'Tous', 'value' => null],
            ['label' => '2FA active', 'value' => 'enabled'],
            ['label' => '2FA inactive', 'value' => 'disabled'],
        ];
    }
}
