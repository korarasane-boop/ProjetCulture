<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class ContentResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'titre' => $this->title,
            'slug' => $this->slug,
            'extrait' => $this->excerpt,
            'corps' => $this->body,
            'statut' => $this->status,
            'premium' => $this->is_premium,
            'prix' => $this->price,
            'devise' => $this->currency,
            'publie_le' => $this->published_at,
            'valide_le' => $this->validated_at,
            'langue' => $this->whenLoaded('language', fn () => [
                'id' => $this->language->id,
                'nom' => $this->language->name,
                'code' => $this->language->code,
            ]),
            'region' => $this->whenLoaded('region', fn () => $this->region ? [
                'id' => $this->region->id,
                'nom' => $this->region->name,
                'slug' => $this->region->slug,
            ] : null),
            'type' => $this->whenLoaded('type', fn () => [
                'id' => $this->type->id,
                'nom' => $this->type->name,
                'slug' => $this->type->slug,
            ]),
            'auteur' => $this->whenLoaded('author', fn () => [
                'id' => $this->author->id,
                'nom' => $this->author->name,
                'role' => $this->author->role?->name,
            ]),
            'moderateur' => $this->whenLoaded('moderator', fn () => $this->moderator ? [
                'id' => $this->moderator->id,
                'nom' => $this->moderator->name,
            ] : null),
            'supports' => $this->whenLoaded('media', fn () => $this->media->map(fn ($media) => [
                'id' => $media->id,
                'chemin' => $media->path,
                'titre' => $media->title,
                'legende' => $media->caption,
                'principal' => $media->is_primary,
                'type' => $media->type?->name,
            ])->all()),
            'commentaires' => $this->whenLoaded('comments', fn () => $this->comments->map(fn ($comment) => [
                'id' => $comment->id,
                'auteur' => $comment->user?->name,
                'note' => $comment->rating,
                'message' => $comment->body,
                'publie_le' => $comment->posted_at,
            ])->all()),
            'statistiques' => [
                'vues' => $this->view_count,
                'note_moyenne' => $this->rating_avg,
                'nombre_notes' => $this->rating_count,
            ],
            'metadonnees' => $this->metadata,
        ];
    }
}
