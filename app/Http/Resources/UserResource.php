<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'email' => $this->email,
            'phone' => $this->phone,
            'status' => $this->status,
            'role_id' => $this->role_id,
            'role_name' => $this->role?->name,
            'role_slug' => $this->role?->slug,
            'language' => $this->whenLoaded('language', fn () => [
                'id' => $this->language->id,
                'name' => $this->language->name,
            ]),
            'region' => $this->whenLoaded('region', fn () => [
                'id' => $this->region->id,
                'name' => $this->region->name,
            ]),
            'role' => $this->whenLoaded('role', fn () => [
                'id' => $this->role->id,
                'name' => $this->role->name,
                'slug' => $this->role->slug,
            ]),
            'requests_count' => $this->when(isset($this->contribution_requests_count), (int) $this->contribution_requests_count),
            'two_factor_enabled' => (bool) $this->two_factor_confirmed_at,
            'joined_at' => optional($this->created_at)->toIso8601String(),
            'onboarded_at' => optional($this->onboarded_at)->toIso8601String(),
            'avatar_url' => $this->avatar_path ? asset('storage/'.$this->avatar_path) : null,
        ];
    }
}
