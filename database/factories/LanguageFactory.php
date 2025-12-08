<?php

namespace Database\Factories;

use App\Models\Language;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Language>
 */
class LanguageFactory extends Factory
{
    protected $model = Language::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->languageCode();
        $code = Str::lower(substr($name, 0, 3)).fake()->unique()->randomDigit();

        return [
            'name' => ucfirst($name),
            'native_name' => ucfirst($name),
            'code' => substr($code, 0, 5),
            'language_family' => fake()->word(),
            'writing_system' => fake()->word(),
            'description' => fake()->sentence(),
            'metadata' => [
                'region' => fake()->country(),
            ],
            'is_active' => true,
        ];
    }
}
