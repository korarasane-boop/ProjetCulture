<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            ['name' => 'Administrateur', 'is_requestable' => false],
            ['name' => 'Modérateur', 'is_requestable' => true],
            ['name' => 'Auteur', 'is_requestable' => true],
            ['name' => 'Utilisateur', 'is_requestable' => false],
        ];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                ['slug' => Str::slug($role['name'])],
                [
                    'name' => $role['name'],
                    'description' => $role['name'].' de la plateforme culturelle béninoise.',
                    'is_requestable' => $role['is_requestable'],
                ]
            );
        }
    }
}
