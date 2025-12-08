<?php

namespace Database\Factories;

use App\Models\ContributionRequest;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ContributionRequest>
 */
class ContributionRequestFactory extends Factory
{
    protected $model = ContributionRequest::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'requested_role_id' => Role::factory(),
            'status' => 'en_attente',
            'motivation' => fake()->paragraph(),
            'portfolio_url' => fake()->url(),
            'reviewed_by' => null,
            'reviewed_at' => null,
            'review_notes' => null,
        ];
    }
}
