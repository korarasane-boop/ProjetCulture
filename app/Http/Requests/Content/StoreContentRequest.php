<?php

namespace App\Http\Requests\Content;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreContentRequest extends FormRequest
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
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'body' => ['required', 'string'],
            'language_id' => ['required', 'exists:languages,id'],
            'region_id' => ['nullable', 'exists:regions,id'],
            'content_type_id' => ['required', 'exists:content_types,id'],
            'parent_id' => ['nullable', 'exists:contents,id'],
            'is_premium' => ['sometimes', 'boolean'],
            'price' => Rule::when(
                $this->boolean('is_premium'),
                ['required', 'numeric', 'min:300', 'max:9999.99'],
                ['nullable', 'numeric', 'min:0', 'max:9999.99']
            ),
            'currency' => ['nullable', 'string', 'size:3', 'in:XOF'],
            'metadata' => ['nullable', 'array'],
        ];
    }

    /**
     * Normalize the validated data for persistence.
     *
     * @return array<string, mixed>
     */
    public function contentAttributes(): array
    {
        $data = $this->validated();
        $data['is_premium'] = (bool) ($data['is_premium'] ?? false);
        $data['price'] = $data['is_premium'] ? ($data['price'] ?? 0) : 0;
        $data['currency'] = $data['currency'] ?? 'XOF';

        return $data;
    }
}
