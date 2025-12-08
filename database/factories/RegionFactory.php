<?php

namespace Database\Factories;

use App\Models\Region;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Region>
 */
class RegionFactory extends Factory
{
    protected $model = Region::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->city();

        return [
            'name' => $name,
            'slug' => Str::slug($name.' '.fake()->numberBetween(1, 99)),
            'capital' => fake()->city(),
            'description' => fake()->paragraph(),
            'population' => fake()->numberBetween(50000, 2000000),
            'area_km2' => fake()->randomFloat(2, 100, 30000),
            'latitude' => fake()->latitude(),
            'longitude' => fake()->longitude(),
            'featured_image' => null,
            'metadata' => [
                'climate' => fake()->word(),
            ],
            'is_active' => true,
        ];
    }
}
