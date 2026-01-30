<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreArticleRequest;
use App\Http\Resources\ArticleDetailResource;
use App\Http\Resources\ArticleResource;
use App\Services\ArticleService;
use Illuminate\Http\JsonResponse;

class ArticleController extends Controller
{
    public function __construct(
        private readonly ArticleService $articles,
    ) {
    }


    public function index(): JsonResponse
    {
        $articles = $this->articles->list();

        return response()->json(
            ArticleResource::collection($articles)
        );
    }


    public function store(StoreArticleRequest $request): JsonResponse
    {
        $article = $this->articles->create($request->validated());

        return response()->json(
            new ArticleDetailResource($article),
            201
        );
    }


    public function show(string $id): JsonResponse
    {
        $article = $this->articles->findWithComments($id);

        return response()->json(
            new ArticleDetailResource($article)
        );
    }
}
