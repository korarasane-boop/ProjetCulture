<?php

namespace App\Actions\Fortify;

use App\Models\Language;
use App\Models\Region;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    use PasswordValidationRules;

    /**
     * Validate and create a newly registered user.
     *
     * @param  array<string, string>  $input
     */
    public function create(array $input): User
    {
        Validator::make($input, [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique(User::class),
            ],
            'password' => $this->passwordRules(),
        ])->validate();

        [$firstName, $lastName] = $this->splitName($input['name']);

        $defaultRole = Role::firstOrCreate(
            ['slug' => 'utilisateur'],
            [
                'name' => 'Utilisateur',
                'description' => 'Compte citoyen créé automatiquement.',
                'is_requestable' => false,
            ],
        );

        $defaultLanguage = Language::firstOrCreate(
            ['code' => 'fr'],
            [
                'name' => 'Français (Bénin)',
                'native_name' => 'Français',
                'language_family' => 'indo-européenne',
                'writing_system' => 'Latin',
                'description' => 'Langue par défaut pour les nouveaux comptes.',
                'metadata' => null,
                'is_active' => true,
            ],
        );

        $defaultRegion = Region::firstOrCreate(
            ['slug' => 'littoral'],
            [
                'name' => 'Littoral',
                'capital' => 'Cotonou',
                'description' => 'Département par défaut pour la création automatisée.',
                'population' => null,
                'area_km2' => null,
                'latitude' => null,
                'longitude' => null,
                'featured_image' => null,
                'metadata' => null,
                'is_active' => true,
            ],
        );

        return User::create([
            'name' => $input['name'],
            'first_name' => $firstName,
            'last_name' => $lastName,
            'status' => 'actif',
            'role_id' => $defaultRole->id,
            'language_id' => $defaultLanguage->id,
            'region_id' => $defaultRegion->id,
            'email' => $input['email'],
            'password' => $input['password'],
            'onboarded_at' => now(),
        ]);
    }

    /**
     * @return array{0: string, 1: string}
     */
    private function splitName(string $fullName): array
    {
        $parts = preg_split('/\s+/', trim($fullName)) ?: [];
        $first = array_shift($parts) ?: $fullName;
        $last = trim(implode(' ', $parts));

        return [$first, $last !== '' ? $last : $first];
    }
}
