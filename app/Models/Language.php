<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Language extends Model
{
    use HasFactory;

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'native_name',
        'code',
        'language_family',
        'writing_system',
        'description',
        'metadata',
        'is_active',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'metadata' => 'array',
        'is_active' => 'boolean',
    ];

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function contents()
    {
        return $this->hasMany(Content::class);
    }

    public function regions()
    {
        return $this->belongsToMany(Region::class)
            ->withPivot(['is_primary', 'speakers_estimate', 'status', 'notes'])
            ->withTimestamps();
    }
}
