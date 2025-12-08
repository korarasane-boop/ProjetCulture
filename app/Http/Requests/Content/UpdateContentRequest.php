<?php

namespace App\Http\Requests\Content;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateContentRequest extends FormRequest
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
            'title' => ['sometimes', 'string', 'max:255'],
            'excerpt' => ['sometimes', 'nullable', 'string', 'max:500'],
            'body' => ['sometimes', 'string'],
            'language_id' => ['sometimes', 'exists:languages,id'],
            'region_id' => ['sometimes', 'nullable', 'exists:regions,id'],
            'content_type_id' => ['sometimes', 'exists:content_types,id'],
            'parent_id' => ['sometimes', 'nullable', 'exists:contents,id'],
            'is_premium' => ['sometimes', 'boolean'],
            'price' => Rule::when(
                $this->boolean('is_premium'),
                ['required', 'numeric', 'min:300', 'max:9999.99'],
                ['nullable', 'numeric', 'min:0', 'max:9999.99']
            ),
            'currency' => ['sometimes', 'string', 'size:3', 'in:XOF'],
            'metadata' => ['sometimes', 'nullable', 'array'],
            'status' => ['sometimes', 'in:brouillon,en_attente,publie,archive'],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function contentAttributes(): array
    {
        $data = $this->validated();

        if (array_key_exists('is_premium', $data)) {
            $data['is_premium'] = (bool) $data['is_premium'];
            $data['price'] = $data['is_premium'] ? ($data['price'] ?? 0) : 0;
        }

        if (array_key_exists('currency', $data)) {
            $data['currency'] = $data['currency'] ?? 'XOF';
        }

        return $data;
    }
}
