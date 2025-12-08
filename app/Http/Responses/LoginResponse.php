<?php

namespace App\Http\Responses;

use Illuminate\Http\RedirectResponse;
use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;

class LoginResponse implements LoginResponseContract
{
    public function toResponse($request): RedirectResponse
    {
        $user = $request->user()?->loadMissing('role');
        $roleSlug = $user?->role?->slug;

        $destination = match ($roleSlug) {
            'administrateur', 'moderateur', 'auteur' => route('dashboard'),
            default => route('profile.edit'),
        };

        return redirect()->intended($destination);
    }
}
