<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('contents', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('excerpt', 500)->nullable();
            $table->longText('body');
            $table->enum('status', ['brouillon', 'en_attente', 'publie', 'archive'])->default('brouillon')->index();
            $table->boolean('is_featured')->default(false)->index();
            $table->foreignId('parent_id')->nullable()->constrained('contents')->nullOnDelete();
            $table->foreignId('language_id')->constrained()->cascadeOnUpdate()->restrictOnDelete();
            $table->foreignId('region_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('content_type_id')->constrained()->cascadeOnUpdate()->restrictOnDelete();
            $table->foreignId('author_id')->constrained('users')->cascadeOnUpdate()->restrictOnDelete();
            $table->foreignId('moderator_id')->nullable()->constrained('users')->nullOnDelete();
            $table->boolean('is_premium')->default(false)->index();
            $table->decimal('price', 8, 2)->default(0);
            $table->string('currency', 3)->default('XOF');
            $table->unsignedBigInteger('view_count')->default(0);
            $table->unsignedInteger('rating_count')->default(0);
            $table->decimal('rating_avg', 3, 2)->default(0);
            $table->json('metadata')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamp('validated_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['language_id', 'region_id']);
            $table->index(['content_type_id', 'is_premium']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contents');
    }
};
