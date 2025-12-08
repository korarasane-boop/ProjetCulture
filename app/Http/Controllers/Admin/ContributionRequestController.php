<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ContributionRequestResource;
use App\Models\ContributionRequest;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ContributionRequestController extends Controller
{
    public function index(Request $request): Response|AnonymousResourceCollection
    {
        $isInertia = (bool) $request->header('X-Inertia');
        $status = $request->input('status');

        $requests = ContributionRequest::query()
            ->with(['user', 'requestedRole', 'reviewer'])
            ->when($status, fn ($query) => $query->where('status', $status))
            ->latest()
            ->paginate($request->integer('per_page', 20))
            ->withQueryString();

        if ($request->expectsJson() && ! $isInertia) {
            return ContributionRequestResource::collection($requests);
        }

        return Inertia::render('admin/contributions/index', [
            'filters' => [
                'status' => $status,
            ],
            'statusOptions' => $this->statusOptions(),
            'requests' => ContributionRequestResource::collection($requests)->response()->getData(true),
        ]);
    }

    public function update(Request $request, ContributionRequest $contributionRequest)
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['approuve', 'refuse'])],
            'review_notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $contributionRequest->fill([
            'status' => $data['status'],
            'review_notes' => $data['review_notes'] ?? null,
            'reviewed_by' => $request->user()->id,
            'reviewed_at' => now(),
        ])->save();

        if ($data['status'] === 'approuve') {
            $contributionRequest->user->update([
                'role_id' => $contributionRequest->requested_role_id,
            ]);
        }

        return ContributionRequestResource::make($contributionRequest->load(['user', 'requestedRole', 'reviewer']));
    }

    /**
     * @return array<int, array{label: string, value: ?string}>
     */
    private function statusOptions(): array
    {
        return [
            ['label' => 'Toutes', 'value' => null],
            ['label' => 'En attente', 'value' => 'en_attente'],
            ['label' => 'Approuvees', 'value' => 'approuve'],
            ['label' => 'Refusees', 'value' => 'refuse'],
        ];
    }
}
