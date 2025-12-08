<?php

namespace Database\Factories;

use App\Models\Content;
use App\Models\Media;
use App\Models\MediaType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Media>
 */
class MediaFactory extends Factory
{
    protected $model = Media::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'content_id' => Content::factory(),
            'media_type_id' => MediaType::factory(),
            'path' => fake()->imageUrl(),
            'title' => fake()->sentence(3),
            'caption' => fake()->sentence(),
            'credits' => fake()->name(),
            'is_primary' => fake()->boolean(20),
            'position' => fake()->numberBetween(0, 5),
            'metadata' => [
                'source' => fake()->company(),
            ],
        ];
    }
}
