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
        Schema::table('users', function (Blueprint $table) {
            $table->string('first_name')->nullable()->after('name');
            $table->string('last_name')->nullable()->after('first_name');
            $table->enum('gender', ['masculin', 'feminin', 'autre'])->nullable()->after('last_name');
            $table->date('birth_date')->nullable()->after('gender');
            $table->string('status')->default('actif')->after('birth_date');
            $table->string('avatar_path')->nullable()->after('status');
            $table->string('phone')->nullable()->after('avatar_path');
            $table->foreignId('region_id')->nullable()->after('phone')->constrained()->cascadeOnUpdate()->nullOnDelete();
            $table->foreignId('language_id')->nullable()->after('region_id')->constrained()->cascadeOnUpdate()->nullOnDelete();
            $table->foreignId('role_id')->after('language_id')->constrained()->cascadeOnUpdate()->restrictOnDelete();
            $table->timestamp('onboarded_at')->nullable()->after('role_id');

            $table->index(['status', 'role_id']);
            $table->index('language_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex(['status', 'role_id']);
            $table->dropIndex(['language_id']);

            $table->dropForeign(['role_id']);
            $table->dropForeign(['language_id']);
            $table->dropForeign(['region_id']);

            $table->dropColumn([
                'first_name',
                'last_name',
                'gender',
                'birth_date',
                'status',
                'avatar_path',
                'phone',
                'region_id',
                'language_id',
                'role_id',
                'onboarded_at',
            ]);
        });
    }
};
