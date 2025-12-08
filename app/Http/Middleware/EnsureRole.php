<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureRole
{
    /**
     * @param  array<int, string>  $roles
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (! $user || ! $user->role) {
            abort(403, 'Action non autorisée.');
        }

        $roleSlug = strtolower($user->role->slug);
        $acceptableRoles = array_map('strtolower', $roles);

        if ($roleSlug === 'administrateur') {
            return $next($request);
        }

        if (! in_array($roleSlug, $acceptableRoles, true)) {
            abort(403, 'Ce rôle ne permet pas cette action.');
        }

        return $next($request);
    }
}
