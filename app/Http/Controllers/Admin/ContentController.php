<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ContentResource;
use App\Models\Content;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ContentController extends Controller
{
    public function index(Request $request)
    {
        $contents = Content::query()
            ->with(['author', 'moderator', 'language', 'region', 'type'])
            ->when($request->filled('status'), fn ($query) => $query->where('status', $request->input('status')))
            ->orderByDesc('updated_at')
            ->paginate($request->integer('per_page', 25));

        return ContentResource::collection($contents);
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
}
