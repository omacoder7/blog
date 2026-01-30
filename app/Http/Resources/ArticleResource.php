<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ArticleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'content' => $this->content,
            'excerpt' => \Illuminate\Support\Str::limit($this->content, 150),
            'created_at' => $this->created_at?->format('Y-m-d H:i:s'),
        ];
    }
}


