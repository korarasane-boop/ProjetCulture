<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureTwoFactorEnabled
{
    /**
     * Enforce two-factor authentication for authors and moderators.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user) {
            abort(403);
        }

        $roleSlug = strtolower($user->role?->slug ?? '');

        if (in_array($roleSlug, ['auteur', 'moderateur'], true) && ! $user->two_factor_confirmed_at) {
            return redirect()->route('two-factor.show')->with(
                'status',
                'Activez l’authentification à deux facteurs pour accéder à cet espace.'
            );
        }

        return $next($request);
    }
}
