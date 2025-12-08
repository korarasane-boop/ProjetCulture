<?php

namespace App\Models;

use Illuminate\Database\Eloquent\{Builder, Model, SoftDeletes};
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Content extends Model
{
    use HasFactory;
    use SoftDeletes;

    /**
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'body',
        'status',
        'is_featured',
        'parent_id',
        'language_id',
        'region_id',
        'content_type_id',
        'author_id',
        'moderator_id',
        'is_premium',
        'price',
        'currency',
        'view_count',
        'rating_count',
        'rating_avg',
        'metadata',
        'published_at',
        'validated_at',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'is_featured' => 'boolean',
        'is_premium' => 'boolean',
        'metadata' => 'array',
        'price' => 'decimal:2',
        'rating_avg' => 'decimal:2',
        'published_at' => 'datetime',
        'validated_at' => 'datetime',
    ];

    public function language()
    {
        return $this->belongsTo(Language::class);
    }

    public function region()
    {
        return $this->belongsTo(Region::class);
    }

    public function type()
    {
        return $this->belongsTo(ContentType::class, 'content_type_id');
    }

    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function moderator()
    {
        return $this->belongsTo(User::class, 'moderator_id');
    }

    public function media()
    {
        return $this->hasMany(Media::class);
    }

    public function primaryMedia()
    {
        return $this->hasOne(Media::class)->where('is_primary', true);
    }

    public function comments()
    {
        return $this->hasMany(Comment::class);
    }

    public function parent()
    {
        return $this->belongsTo(self::class, 'parent_id');
    }

    public function children()
    {
        return $this->hasMany(self::class, 'parent_id');
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', 'publie');
    }

    public function scopePremium(Builder $query): Builder
    {
        return $query->where('is_premium', true);
    }
}
