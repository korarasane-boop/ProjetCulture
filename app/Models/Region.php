<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Region extends Model
{
    use HasFactory;

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'slug',
        'capital',
        'description',
        'population',
        'area_km2',
        'latitude',
        'longitude',
        'featured_image',
        'metadata',
        'is_active',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'metadata' => 'array',
        'is_active' => 'boolean',
        'population' => 'integer',
        'area_km2' => 'float',
        'latitude' => 'float',
        'longitude' => 'float',
    ];

    public function languages()
    {
        return $this->belongsToMany(Language::class)
            ->withPivot(['is_primary', 'speakers_estimate', 'status', 'notes'])
            ->withTimestamps();
    }

    public function contents()
    {
        return $this->hasMany(Content::class);
    }

    public function residents()
    {
        return $this->hasMany(User::class);
    }
}
