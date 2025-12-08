<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Resources\ContentResource;
use App\Models\Content;
use Illuminate\Http\Request;

class ContentController extends Controller
{
    public function index(Request $request)
    {
        $query = Content::query()
            ->published()
            ->with(['language', 'region', 'type', 'author.role', 'primaryMedia'])
            ->withCount('comments')
            ->orderByDesc('published_at');

        if ($search = $request->string('search')->toString()) {
            $query->where(fn ($builder) => $builder
                ->where('title', 'like', "%{$search}%")
                ->orWhere('excerpt', 'like', "%{$search}%"));
        }

        if ($languageId = $request->integer('language_id')) {
            $query->where('language_id', $languageId);
        }

        if ($regionId = $request->integer('region_id')) {
            $query->where('region_id', $regionId);
        }

        if ($typeId = $request->integer('content_type_id')) {
            $query->where('content_type_id', $typeId);
        }

        if ($request->boolean('premium')) {
            $query->where('is_premium', true);
        }

        $contents = $query->paginate($request->integer('per_page', 12));

        return ContentResource::collection($contents);
    }

    public function show(Content $content)
    {
        abort_unless($content->status === 'publie', 404);

        $content->load(['language', 'region', 'type', 'author.role', 'primaryMedia', 'media', 'comments.user']);

        return ContentResource::make($content);
    }
}
