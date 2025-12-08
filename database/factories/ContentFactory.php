<?php

namespace Database\Factories;

use App\Models\Content;
use App\Models\ContentType;
use App\Models\Language;
use App\Models\Region;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Content>
 */
class ContentFactory extends Factory
{
    protected $model = Content::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = fake()->unique()->sentence(6);

        return [
            'title' => $title,
            'slug' => Str::slug($title.' '.fake()->unique()->randomNumber()),
            'excerpt' => fake()->paragraph(),
            'body' => fake()->paragraphs(4, true),
            'status' => fake()->randomElement(['brouillon', 'en_attente', 'publie']),
            'is_featured' => fake()->boolean(20),
            'language_id' => Language::factory(),
            'region_id' => Region::factory(),
            'content_type_id' => ContentType::factory(),
            'author_id' => User::factory(),
            'moderator_id' => User::factory(),
            'is_premium' => fake()->boolean(30),
            'price' => fake()->randomFloat(2, 0, 2500),
            'currency' => 'XOF',
            'view_count' => fake()->numberBetween(0, 100000),
            'rating_count' => fake()->numberBetween(0, 500),
            'rating_avg' => fake()->randomFloat(2, 0, 5),
            'metadata' => [
                'tags' => fake()->words(3),
            ],
            'published_at' => fake()->optional()->dateTimeBetween('-1 years', 'now'),
            'validated_at' => fake()->optional()->dateTimeBetween('-1 years', 'now'),
        ];
    }
}
