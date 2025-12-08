<?php

namespace Database\Seeders;

use App\Models\MediaType;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class MediaTypeSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            'Image',
            'Audio',
            'Vidéo',
            'Document',
        ];

        foreach ($types as $type) {
            MediaType::updateOrCreate(
                ['slug' => Str::slug($type)],
                [
                    'name' => $type,
                    'description' => 'Fichier de type '.$type.' associé à un contenu.',
                ]
            );
        }
    }
}
