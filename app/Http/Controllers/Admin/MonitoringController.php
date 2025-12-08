<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Content;
use App\Models\ContributionRequest;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class MonitoringController extends Controller
{
    public function overview()
    {
        $contentTotals = Content::select('status', DB::raw('count(*) as total'))
            ->groupBy('status')
            ->pluck('total', 'status');

        $premiumCount = Content::where('is_premium', true)->count();
        $pendingContributions = ContributionRequest::where('status', 'en_attente')->count();
        $authors = User::whereHas('role', fn ($query) => $query->where('slug', 'auteur'))->count();
        $moderators = User::whereHas('role', fn ($query) => $query->where('slug', 'moderateur'))->count();

        return response()->json([
            'contenus' => $contentTotals,
            'contenus_premium' => $premiumCount,
            'demandes_contribution_en_attente' => $pendingContributions,
            'auteurs_actifs' => $authors,
            'moderateurs_actifs' => $moderators,
        ]);
    }
}
