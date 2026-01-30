<?php

namespace App\Services;

use App\Models\Article;
use App\Models\Comment;

class CommentService
{
    public function createForArticle(string $articleId, array $data): Comment
    {
        $article = Article::findOrFail($articleId);

        return $article->comments()->create($data);
    }
}


