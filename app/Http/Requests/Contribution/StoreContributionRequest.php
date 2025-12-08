<?php

namespace App\Http\Requests\Contribution;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreContributionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'requested_role_id' => [
                'required',
                Rule::exists('roles', 'id')->where(fn ($query) => $query->where('is_requestable', true)),
            ],
            'motivation' => ['required', 'string', 'min:50', 'max:2000'],
            'portfolio_url' => ['nullable', 'url', 'max:255'],
        ];
    }
}
