<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Media extends Model
{
    use HasFactory;
    use SoftDeletes;

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'content_id',
        'media_type_id',
        'path',
        'title',
        'caption',
        'credits',
        'is_primary',
        'position',
        'metadata',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'is_primary' => 'boolean',
        'metadata' => 'array',
    ];

    public function content()
    {
        return $this->belongsTo(Content::class);
    }

    public function type()
    {
        return $this->belongsTo(MediaType::class, 'media_type_id');
    }
}
