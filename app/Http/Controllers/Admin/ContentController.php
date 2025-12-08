<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ContentResource;
use App\Models\Content;
use App\Models\Language;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ContentController extends Controller
{
    public function index(Request $request): Response|AnonymousResourceCollection
    {
        $isInertia = (bool) $request->header('X-Inertia');
        $search = $request->input('search');
        $premium = $request->input('premium');

        $filters = [
            'search' => is_string($search) && trim($search) !== '' ? trim($search) : null,
            'status' => $request->input('status') ?: null,
            'language' => $request->input('language') ?: null,
            'premium' => $premium === '' ? null : $premium,
        ];

        $contents = Content::query()
            ->with(['author', 'moderator', 'language', 'region', 'type'])
            ->when($filters['search'], function ($query, $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, $status) => $query->where('status', $status))
            ->when($filters['language'], fn ($query, $language) => $query->where('language_id', $language))
            ->when(! is_null($filters['premium']), fn ($query, $premium) => $query->where('is_premium', filter_var($premium, FILTER_VALIDATE_BOOL)))
            ->orderByDesc('updated_at')
            ->paginate($request->integer('per_page', 25));

        if ($request->expectsJson() && ! $isInertia) {
            return ContentResource::collection($contents);
        }

        return Inertia::render('admin/contents/index', [
            'filters' => $filters,
            'statusOptions' => $this->statusOptions(),
            'languageOptions' => $this->languageOptions(),
            'contents' => ContentResource::collection($contents)->response()->getData(true),
        ]);
    }

    public function updateStatus(Request $request, Content $content)
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['brouillon', 'en_attente', 'publie', 'archive'])],
            'is_featured' => ['sometimes', 'boolean'],
        ]);

        $content->fill($data);

        if ($data['status'] === 'publie' && ! $content->published_at) {
            $content->published_at = now();
        }

        $content->save();

        return ContentResource::make($content->fresh()->load(['author', 'moderator', 'language', 'region', 'type']));
    }

    /**
     * @return array<int, array{label: string, value: string|null}>
     */
    private function statusOptions(): array
    {
        return [
            ['label' => 'Tous', 'value' => null],
            ['label' => 'Brouillon', 'value' => 'brouillon'],
            ['label' => 'En attente', 'value' => 'en_attente'],
            ['label' => 'Publie', 'value' => 'publie'],
            ['label' => 'Archive', 'value' => 'archive'],
        ];
    }

    /**
     * @return array<int, array{label: string, value: string, code: string|null}>
     */
    private function languageOptions(): array
    {
        return Language::query()
            ->orderBy('name')
            ->get(['id', 'name', 'code'])
            ->map(fn ($language) => [
                'label' => $language->name,
                'value' => (string) $language->id,
                'code' => $language->code,
            ])
            ->all();
    }
}
