<?php

namespace App\Http\Controllers\Author;

use App\Http\Controllers\Controller;
use App\Http\Requests\Content\StoreContentRequest;
use App\Http\Requests\Content\UpdateContentRequest;
use App\Http\Resources\ContentResource;
use App\Models\Content;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ContentController extends Controller
{
    public function index(Request $request)
    {
        $contents = $request->user()->authoredContents()
            ->with(['language', 'region', 'type'])
            ->withCount('comments')
            ->latest('updated_at')
            ->paginate($request->integer('per_page', 15));

        return ContentResource::collection($contents);
    }

    public function show(Request $request, Content $content)
    {
        $this->authorizeContent($request->user()->id, $content);

        return ContentResource::make($content->load(['language', 'region', 'type', 'media', 'comments']));
    }

    public function store(StoreContentRequest $request)
    {
        $data = $request->contentAttributes();

        $content = Content::create(array_merge($data, [
            'author_id' => $request->user()->id,
            'status' => 'brouillon',
            'slug' => $this->buildUniqueSlug($data['title']),
        ]));

        return ContentResource::make($content->load(['language', 'region', 'type']));
    }

    public function update(UpdateContentRequest $request, Content $content)
    {
        $this->authorizeContent($request->user()->id, $content);

        $data = $request->contentAttributes();

        if (! array_key_exists('is_premium', $data) && array_key_exists('price', $data) && $content->is_premium) {
            $this->assertPremiumPrice($data['price']);
        }

        if (($data['is_premium'] ?? null) === false) {
            $data['price'] = 0;
        }

        if (array_key_exists('title', $data)) {
            $content->slug = $this->buildUniqueSlug($data['title'], $content->id);
        }

        $content->fill($data)->save();

        return ContentResource::make($content->fresh()->load(['language', 'region', 'type']));
    }

    public function destroy(Request $request, Content $content)
    {
        $this->authorizeContent($request->user()->id, $content);

        $content->delete();

        return response()->noContent();
    }

    public function submitForReview(Request $request, Content $content)
    {
        $this->authorizeContent($request->user()->id, $content);

        $content->update([
            'status' => 'en_attente',
        ]);

        return ContentResource::make($content->fresh());
    }

    private function authorizeContent(int $authorId, Content $content): void
    {
        abort_unless($content->author_id === $authorId, 403, 'Ce contenu ne vous appartient pas.');
    }

    private function assertPremiumPrice(mixed $price): void
    {
        $numericPrice = $price !== null ? (float) $price : null;

        if ($numericPrice === null || $numericPrice < 300 || $numericPrice > 9999.99) {
            abort(422, 'Le prix d’un contenu payant doit être compris entre 300 et 10 000 FCFA.');
        }
    }

    private function buildUniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'contenu';
        $slug = $base;
        $suffix = 1;

        while (
            Content::where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $base.'-'.$suffix++;
        }

        return $slug;
    }
}
