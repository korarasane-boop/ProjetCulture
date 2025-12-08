<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    use HasFactory;

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'slug',
        'description',
        'is_requestable',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'is_requestable' => 'boolean',
    ];

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function contributionRequests()
    {
        return $this->hasMany(ContributionRequest::class, 'requested_role_id');
    }
}
