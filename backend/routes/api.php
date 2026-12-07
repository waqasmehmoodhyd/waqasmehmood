<?php

use App\Http\Controllers\Api\SeoToolController;
use App\Http\Controllers\Api\PortfolioController;
use App\Http\Controllers\Api\AdminAuthController;
use App\Http\Controllers\Api\AuditPulseAdminController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\MathSolverController;
use App\Http\Controllers\Api\SiteCrawlerController;
use App\Http\Controllers\Api\AeoGeoAnalyzerController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// 1. Portfolio Endpoints (Public read, Admin protected write/delete)
Route::get('/portfolio', [PortfolioController::class, 'index']);
Route::post('/portfolio', [PortfolioController::class, 'store']);
Route::delete('/portfolio/{id}', [PortfolioController::class, 'destroy']);

// 2. Admin Auth / Session Verification
Route::post('/admin/login', [AdminAuthController::class, 'login']);
Route::get('/admin/verify', [AdminAuthController::class, 'verify']);

// 3. Contact Form Submission & Inquiries
Route::post('/contact', [ContactController::class, 'store']);
Route::get('/admin/inquiries', [ContactController::class, 'index']);

// 4. No-API SEO 4-Pillar & Subtools Endpoints (from waqasmehmood.com)
Route::prefix('tools')->group(function () {
    Route::post('/run-subtool', [SeoToolController::class, 'runSubtool']);
    Route::post('/on-page-audit', [SeoToolController::class, 'analyzeOnPage']);
    Route::post('/off-page-audit', [SeoToolController::class, 'analyzeOffPage']);
    Route::post('/technical-audit', [SeoToolController::class, 'analyzeTechnical']);
    Route::post('/local-audit', [SeoToolController::class, 'analyzeLocal']);
});

// 5. Free AI Math Solver Endpoint (Photo OCR + Step-by-Step Solver)
Route::post('/math/solve', [MathSolverController::class, 'solve']);

// 6. Multi-Page Website Crawler & Site Auditor (Online Screaming Frog Lite)
Route::get('/crawler/stream', [SiteCrawlerController::class, 'stream']);

// 7. AI / AEO / GEO Engine Analyzer Scraper
Route::post('/seo/analyze', [AeoGeoAnalyzerController::class, 'analyze']);
Route::post('/tools/aeo-geo-analyze', [AeoGeoAnalyzerController::class, 'analyze']);

// 8. AuditPulse Extension Remote Control & Telemetry
Route::get('/auditpulse/config', [AuditPulseAdminController::class, 'getConfig']);
Route::post('/auditpulse/config', [AuditPulseAdminController::class, 'saveConfig']);
Route::post('/auditpulse/telemetry', [AuditPulseAdminController::class, 'recordTelemetry']);
Route::get('/auditpulse/telemetry', [AuditPulseAdminController::class, 'getTelemetry']);

