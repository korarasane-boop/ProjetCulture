<?php

namespace Database\Seeders;

use App\Models\Language;
use App\Models\Region;
use Illuminate\Database\Seeder;

class LanguageRegionSeeder extends Seeder
{
    public function run(): void
    {
        $bindings = [
            'littoral' => [
                ['code' => 'fr', 'primary' => true, 'speakers' => 700000],
                ['code' => 'fon', 'primary' => true, 'speakers' => 600000],
                ['code' => 'gun', 'primary' => false, 'speakers' => 250000],
            ],
            'oueme' => [
                ['code' => 'fr', 'primary' => true, 'speakers' => 650000],
                ['code' => 'gun', 'primary' => true, 'speakers' => 300000],
                ['code' => 'yor', 'primary' => false, 'speakers' => 200000],
            ],
            'plateau' => [
                ['code' => 'fr', 'primary' => true, 'speakers' => 400000],
                ['code' => 'yor', 'primary' => true, 'speakers' => 250000],
            ],
            'zou' => [
                ['code' => 'fr', 'primary' => true, 'speakers' => 500000],
                ['code' => 'fon', 'primary' => true, 'speakers' => 450000],
            ],
            'atacora' => [
                ['code' => 'fr', 'primary' => true, 'speakers' => 350000],
                ['code' => 'bar', 'primary' => true, 'speakers' => 200000],
            ],
            'alibori' => [
                ['code' => 'fr', 'primary' => true, 'speakers' => 320000],
                ['code' => 'den', 'primary' => true, 'speakers' => 250000],
                ['code' => 'bar', 'primary' => false, 'speakers' => 100000],
            ],
            'borgou' => [
                ['code' => 'fr', 'primary' => true, 'speakers' => 500000],
                ['code' => 'bar', 'primary' => true, 'speakers' => 350000],
            ],
        ];

        $languages = Language::all()->keyBy('code');
        $regions = Region::all()->keyBy('slug');

        foreach ($bindings as $regionSlug => $languageEntries) {
            $region = $regions->get($regionSlug);

            if (! $region) {
                continue;
            }

            foreach ($languageEntries as $entry) {
                $language = $languages->get($entry['code']);

                if (! $language) {
                    continue;
                }

                $region->languages()->syncWithoutDetaching([
                    $language->id => [
                        'is_primary' => $entry['primary'],
                        'speakers_estimate' => $entry['speakers'],
                        'status' => 'actif',
                        'notes' => null,
                    ],
                ]);
            }
        }
    }
}
