<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class ContributionRequestResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'statut' => $this->status,
            'motivation' => $this->motivation,
            'portfolio' => $this->portfolio_url,
            'soumise_le' => optional($this->created_at)->toIso8601String(),
            'revue_le' => optional($this->reviewed_at)->toIso8601String(),
            'notes' => $this->review_notes,
            'role_demande' => $this->whenLoaded('requestedRole', fn () => [
                'id' => $this->requestedRole->id,
                'nom' => $this->requestedRole->name,
            ]),
            'demandeur' => $this->whenLoaded('user', fn () => [
                'id' => $this->user->id,
                'nom' => $this->user->name,
                'email' => $this->user->email,
            ]),
            'relecteur' => $this->whenLoaded('reviewer', fn () => [
                'id' => $this->reviewer->id,
                'nom' => $this->reviewer->name,
            ]),
        ];
    }
}
