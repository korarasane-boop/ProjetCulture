<?php

namespace App\Http\Controllers\Moderator;

use App\Http\Controllers\Controller;
use App\Http\Requests\Content\ReviewContentRequest;
use App\Http\Resources\ContentResource;
use App\Models\Content;
use Illuminate\Http\Request;

class ContentModerationController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->input('status', 'en_attente');
        $allowedStatuses = ['brouillon', 'en_attente', 'publie', 'archive'];
        if (! in_array($status, $allowedStatuses, true)) {
            $status = null;
        }

        $contents = Content::query()
            ->when($status, fn ($query) => $query->where('status', $status))
            ->with(['author', 'language', 'region', 'type'])
            ->orderBy('updated_at')
            ->paginate($request->integer('per_page', 20));

        return ContentResource::collection($contents);
    }

    public function review(ReviewContentRequest $request, Content $content)
    {
        $decision = $request->input('decision');
        $notes = $request->input('notes');

        if ($decision === 'approve') {
            $content->fill([
                'status' => 'publie',
                'validated_at' => now(),
                'published_at' => $content->published_at ?? now(),
                'moderator_id' => $request->user()->id,
            ])->save();
        } else {
            $metadata = $content->metadata ?? [];
            $metadata['moderation_notes'] = $notes;

            $content->fill([
                'status' => 'brouillon',
                'metadata' => $metadata,
                'moderator_id' => $request->user()->id,
            ])->save();
        }

        return ContentResource::make($content->fresh()->load(['author', 'language', 'type']));
    }
}
