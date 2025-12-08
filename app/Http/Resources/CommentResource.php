<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class CommentResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'message' => $this->body,
            'note' => $this->rating,
            'statut' => $this->status,
            'publie_le' => $this->posted_at,
            'auteur' => $this->whenLoaded('user', fn () => [
                'id' => $this->user->id,
                'nom' => $this->user->name,
            ]),
        ];
    }
}
