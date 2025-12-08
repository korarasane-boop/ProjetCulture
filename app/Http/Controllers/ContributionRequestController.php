<?php

namespace App\Http\Controllers;

use App\Http\Requests\Contribution\StoreContributionRequest;
use App\Http\Resources\ContributionRequestResource;
use App\Models\ContributionRequest;
use Illuminate\Http\Request;

class ContributionRequestController extends Controller
{
    public function index(Request $request)
    {
        $requests = $request->user()->contributionRequests()
            ->with('requestedRole')
            ->latest()
            ->paginate(10);

        return ContributionRequestResource::collection($requests);
    }

    public function store(StoreContributionRequest $request)
    {
        $user = $request->user();

        if ($user->role && in_array($user->role->slug, ['moderateur', 'auteur'], true)) {
            abort(422, 'Votre rôle actuel ne nécessite pas de nouvelle demande.');
        }

        $existingPending = $user->contributionRequests()
            ->where('requested_role_id', $request->input('requested_role_id'))
            ->where('status', 'en_attente')
            ->exists();

        if ($existingPending) {
            abort(422, 'Une demande est déjà en attente pour ce rôle.');
        }

        $contributionRequest = ContributionRequest::create([
            'user_id' => $user->id,
            'requested_role_id' => $request->input('requested_role_id'),
            'motivation' => $request->input('motivation'),
            'portfolio_url' => $request->input('portfolio_url'),
            'status' => 'en_attente',
        ]);

        return ContributionRequestResource::make($contributionRequest->load('requestedRole'));
    }
}
