<?php

namespace Database\Factories;

use App\Models\MediaType;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<MediaType>
 */
class MediaTypeFactory extends Factory
{
    protected $model = MediaType::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->word();

        return [
            'name' => ucfirst($name),
            'slug' => Str::slug($name.' '.fake()->numberBetween(1, 100)),
            'description' => fake()->sentence(),
        ];
    }
}
