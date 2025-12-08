<?php

namespace Database\Seeders;

use App\Models\Language;
use Illuminate\Database\Seeder;

class LanguageSeeder extends Seeder
{
    public function run(): void
    {
        $languages = [
            [
                'name' => 'Français (Bénin)',
                'native_name' => 'Français',
                'code' => 'fr',
                'family' => 'indo-européenne',
                'writing_system' => 'Latin',
                'description' => 'Langue officielle utilisée dans les institutions et l’éducation.',
            ],
            [
                'name' => 'Fon',
                'native_name' => 'Fɔ̀ngbè',
                'code' => 'fon',
                'family' => 'niger-congo',
                'writing_system' => 'Latin',
                'description' => 'Langue la plus parlée au sud du Bénin, principalement dans le Littoral et le Zou.',
            ],
            [
                'name' => 'Yoruba',
                'native_name' => 'Èdè Yorùbá',
                'code' => 'yor',
                'family' => 'niger-congo',
                'writing_system' => 'Latin',
                'description' => 'Langue véhiculaire dans les régions du sud-est, notamment dans l’Ouémé et le Plateau.',
            ],
            [
                'name' => 'Goun',
                'native_name' => 'Gungbe',
                'code' => 'gun',
                'family' => 'niger-congo',
                'writing_system' => 'Latin',
                'description' => 'Langue proche du fon utilisée autour de Porto-Novo et Sèmè-Podji.',
            ],
            [
                'name' => 'Dendi',
                'native_name' => 'Dandawa',
                'code' => 'den',
                'family' => 'songhaï',
                'writing_system' => 'Latin',
                'description' => 'Langue parlée dans l’Alibori autour de Kandi et Malanville.',
            ],
            [
                'name' => 'Bariba',
                'native_name' => 'Baatonu',
                'code' => 'bar',
                'family' => 'gur',
                'writing_system' => 'Latin',
                'description' => 'Langue majeure du nord-est, parlée dans le Borgou et l’Alibori.',
            ],
        ];

        foreach ($languages as $language) {
            Language::updateOrCreate(
                ['code' => $language['code']],
                [
                    'name' => $language['name'],
                    'native_name' => $language['native_name'],
                    'language_family' => $language['family'],
                    'writing_system' => $language['writing_system'],
                    'description' => $language['description'],
                    'metadata' => null,
                    'is_active' => true,
                ]
            );
        }
    }
}
