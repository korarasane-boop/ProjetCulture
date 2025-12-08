<?php

namespace App\Http\Controllers\Moderator;

use App\Http\Controllers\Controller;
use App\Models\Content;
use Illuminate\Support\Facades\DB;

class MonitoringController extends Controller
{
    public function __invoke()
    {
        $totals = Content::select('status', DB::raw('count(*) as total'))
            ->groupBy('status')
            ->pluck('total', 'status');

        $premium = Content::where('is_premium', true)->count();

        $topLanguages = Content::select('language_id', DB::raw('count(*) as total'))
            ->with('language')
            ->groupBy('language_id')
            ->orderByDesc('total')
            ->limit(5)
            ->get()
            ->map(fn ($row) => [
                'langue' => $row->language?->name,
                'total' => $row->total,
            ]);

        return response()->json([
            'totaux' => $totals,
            'premium' => $premium,
            'langues_phares' => $topLanguages,
        ]);
    }
}
