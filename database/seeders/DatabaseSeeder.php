<?php

namespace Database\Seeders;

use App\Models\Language;
use App\Models\Region;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            RoleSeeder::class,
            LanguageSeeder::class,
            RegionSeeder::class,
            LanguageRegionSeeder::class,
            ContentTypeSeeder::class,
            MediaTypeSeeder::class,
        ]);

        $adminRole = Role::where('slug', 'administrateur')->first() ?? Role::first();
        $defaultLanguage = Language::where('code', 'fr')->first() ?? Language::first();
        $defaultRegion = Region::where('slug', 'littoral')->first() ?? Region::first();

        if ($adminRole && $defaultLanguage) {
            User::updateOrCreate(
                ['email' => 'admin@culture.bj'],
                [
                    'name' => 'Admin Culture',
                    'first_name' => 'Admin',
                    'last_name' => 'Culture',
                    'status' => 'actif',
                    'role_id' => $adminRole->id,
                    'language_id' => $defaultLanguage->id,
                    'region_id' => $defaultRegion?->id,
                    'email_verified_at' => now(),
                    'password' => Hash::make('password'),
                    'onboarded_at' => now(),
                ]
            );
        }
    }
}
