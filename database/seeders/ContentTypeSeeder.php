<?php

namespace Database\Seeders;

use App\Models\ContentType;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ContentTypeSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            ['name' => 'Article patrimonial', 'description' => 'Analyse détaillée sur les pratiques culturelles et patrimoniales.'],
            ['name' => 'Récit oral', 'description' => 'Transcription d’histoires ou de contes issus des traditions béninoises.'],
            ['name' => 'Recette culinaire', 'description' => 'Instructions et anecdotes sur la gastronomie locale.'],
            ['name' => 'Expression artistique', 'description' => 'Mise en lumière des artistes, performances et œuvres majeures.'],
        ];

        foreach ($types as $index => $type) {
            ContentType::updateOrCreate(
                ['slug' => Str::slug($type['name'])],
                [
                    'name' => $type['name'],
                    'description' => $type['description'],
                    'is_default' => $index === 0,
                ]
            );
        }
    }
}
