<?php

use App\Http\Controllers\Admin\ContentController as AdminContentController;
use App\Http\Controllers\Admin\ContributionRequestController as AdminContributionRequestController;
use App\Http\Controllers\Admin\MonitoringController as AdminMonitoringController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\Author\ContentController as AuthorContentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ContributionRequestController;
use App\Http\Controllers\Moderator\ContentModerationController;
use App\Http\Controllers\Moderator\MonitoringController as ModeratorMonitoringController;
use App\Http\Controllers\Public\CommentController as PublicCommentController;
use App\Http\Controllers\Public\ContentController as PublicContentController;
use App\Http\Controllers\Public\PatrimoineController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('patrimoine', PatrimoineController::class)->name('patrimoine');

Route::prefix('contenus')->name('contents.')->group(function () {
    Route::get('/', [PublicContentController::class, 'index'])->name('index');
    Route::get('{content:slug}', [PublicContentController::class, 'show'])->name('show');
    Route::get('{content:slug}/commentaires', [PublicCommentController::class, 'index'])->name('comments.index');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::post('contenus/{content:slug}/commentaires', [PublicCommentController::class, 'store'])
        ->name('contents.comments.store');

    Route::get('contributions', [ContributionRequestController::class, 'index'])->name('contributions.index');
    Route::post('contributions', [ContributionRequestController::class, 'store'])->name('contributions.store');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');
});

Route::middleware(['auth', 'verified', 'role:auteur', 'twofactor.enforced'])
    ->prefix('auteur')
    ->name('author.')
    ->group(function () {
        Route::get('contenus', [AuthorContentController::class, 'index'])->name('contents.index');
        Route::post('contenus', [AuthorContentController::class, 'store'])->name('contents.store');
        Route::get('contenus/{content}', [AuthorContentController::class, 'show'])->name('contents.show');
        Route::match(['put', 'patch'], 'contenus/{content}', [AuthorContentController::class, 'update'])->name('contents.update');
        Route::delete('contenus/{content}', [AuthorContentController::class, 'destroy'])->name('contents.destroy');
        Route::post('contenus/{content}/soumettre', [AuthorContentController::class, 'submitForReview'])
            ->name('contents.submit');
    });

Route::middleware(['auth', 'verified', 'role:moderateur', 'twofactor.enforced'])
    ->prefix('moderation')
    ->name('moderation.')
    ->group(function () {
        Route::get('contenus', [ContentModerationController::class, 'index'])->name('contents.index');
        Route::post('contenus/{content}/review', [ContentModerationController::class, 'review'])->name('contents.review');
        Route::get('monitoring', ModeratorMonitoringController::class)->name('monitoring');
    });

Route::middleware(['auth', 'verified', 'role:administrateur'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('contenus', [AdminContentController::class, 'index'])->name('contents.index');
        Route::match(['put', 'patch'], 'contenus/{content}', [AdminContentController::class, 'updateStatus'])->name('contents.update');

        Route::get('contributions', [AdminContributionRequestController::class, 'index'])->name('contributions.index');
        Route::patch('contributions/{contributionRequest}', [AdminContributionRequestController::class, 'update'])
            ->name('contributions.update');

        Route::get('monitoring', [AdminMonitoringController::class, 'overview'])->name('monitoring');

        Route::get('utilisateurs', [AdminUserController::class, 'index'])->name('users.index');
        Route::get('utilisateurs/{user}', [AdminUserController::class, 'show'])->name('users.show');
        Route::patch('utilisateurs/{user}', [AdminUserController::class, 'update'])->name('users.update');
    });

require __DIR__.'/settings.php';
