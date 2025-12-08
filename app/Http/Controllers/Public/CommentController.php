<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Comment\StoreCommentRequest;
use App\Http\Resources\CommentResource;
use App\Models\Content;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function index(Content $content)
    {
        abort_unless($content->status === 'publie', 404);

        $comments = $content->comments()
            ->where('status', 'visible')
            ->with('user')
            ->latest('posted_at')
            ->paginate(20);

        return CommentResource::collection($comments);
    }

    public function store(StoreCommentRequest $request, Content $content)
    {
        abort_unless($content->status === 'publie', 403);

        $comment = $content->comments()->create([
            'user_id' => $request->user()->id,
            'body' => $request->input('body'),
            'rating' => $request->input('rating'),
            'status' => 'visible',
            'posted_at' => now(),
        ]);

        return CommentResource::make($comment->load('user'));
    }
}
