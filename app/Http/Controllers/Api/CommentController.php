<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCommentRequest;
use App\Http\Resources\CommentResource;
use App\Services\CommentService;
use Illuminate\Http\JsonResponse;

class CommentController extends Controller
{
    public function __construct(
        private readonly CommentService $comments,
    ) {
    }

    public function store(StoreCommentRequest $request, string $articleId): JsonResponse
    {
        $comment = $this->comments->createForArticle(
            $articleId,
            $request->validated()
        );

        return response()->json(
            new CommentResource($comment),
            201
        );
    }
}
