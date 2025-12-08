<?php

namespace Database\Seeders;

use App\Models\Region;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class RegionSeeder extends Seeder
{
    public function run(): void
    {
        $regions = [
            ['name' => 'Alibori', 'capital' => 'Kandi', 'population' => 867463, 'area' => 26242, 'lat' => 11.1348, 'lng' => 2.9397],
            ['name' => 'Atacora', 'capital' => 'Natitingou', 'population' => 772262, 'area' => 20199, 'lat' => 10.3061, 'lng' => 1.3784],
            ['name' => 'Atlantique', 'capital' => 'Allada', 'population' => 1152000, 'area' => 3233, 'lat' => 6.6651, 'lng' => 2.1514],
            ['name' => 'Borgou', 'capital' => 'Parakou', 'population' => 1321466, 'area' => 25956, 'lat' => 9.3371, 'lng' => 2.6303],
            ['name' => 'Collines', 'capital' => 'Savalou', 'population' => 865696, 'area' => 13461, 'lat' => 7.9306, 'lng' => 1.9647],
            ['name' => 'Couffo', 'capital' => 'Aplahoué', 'population' => 745328, 'area' => 2404, 'lat' => 6.9147, 'lng' => 1.6764],
            ['name' => 'Donga', 'capital' => 'Djougou', 'population' => 762620, 'area' => 11126, 'lat' => 9.7081, 'lng' => 1.6652],
            ['name' => 'Littoral', 'capital' => 'Cotonou', 'population' => 817500, 'area' => 79, 'lat' => 6.3690, 'lng' => 2.4331],
            ['name' => 'Mono', 'capital' => 'Lokossa', 'population' => 594177, 'area' => 1399, 'lat' => 6.6396, 'lng' => 1.8667],
            ['name' => 'Ouémé', 'capital' => 'Porto-Novo', 'population' => 1118176, 'area' => 1281, 'lat' => 6.4969, 'lng' => 2.6289],
            ['name' => 'Plateau', 'capital' => 'Pobè', 'population' => 638993, 'area' => 3264, 'lat' => 7.0631, 'lng' => 2.6653],
            ['name' => 'Zou', 'capital' => 'Abomey', 'population' => 951880, 'area' => 5264, 'lat' => 7.1825, 'lng' => 1.9912],
        ];

        foreach ($regions as $region) {
            $slug = Str::slug($region['name']);

            Region::updateOrCreate(
                ['slug' => $slug],
                [
                    'name' => $region['name'],
                    'capital' => $region['capital'],
                    'description' => 'Département du Bénin associé à la plateforme Culture Bénin.',
                    'population' => $region['population'],
                    'area_km2' => $region['area'],
                    'latitude' => $region['lat'],
                    'longitude' => $region['lng'],
                    'featured_image' => null,
                    'metadata' => null,
                    'is_active' => true,
                ]
            );
        }
    }
}
