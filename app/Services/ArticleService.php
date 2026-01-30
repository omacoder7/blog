<?php

namespace App\Services;

use App\Models\Article;
use Illuminate\Support\Collection;

class ArticleService
{
    public function list(): Collection
    {
        return Article::latest()->get();
    }

    public function create(array $data): Article
    {
        return Article::create($data);
    }

    public function findWithComments(string $id): Article
    {
        return Article::with('comments')->findOrFail($id);
    }
}


