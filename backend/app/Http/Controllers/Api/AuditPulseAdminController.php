<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class AuditPulseAdminController extends Controller
{
    private function defaultConfig(): array
    {
        return [
            'onpage' => true,
            'technical' => true,
            'offpage' => true,
            'local' => true,
            'ads' => false,
            'youtube' => false,
            'v3LocalRankCheck' => false,
            'v3ServicePages' => false,
            'v3LocalAeo' => false,
            'v4ReviewsHub' => false,
            'v4AdsStudio' => false,
            'v4YoutubeStudio' => false,
            'report' => true,
            'patreonBanner' => true,
            'patreonUrl' => 'https://waqasmehmood.com/support',
            'patreonCtaText' => 'Donate $1 ♥',
            'intlSupportEnabled' => true,
            'intlSupportUrl' => 'https://www.patreon.com/waqasmehmood26',
            'pkAccountLabel' => 'SadaPay / NayaPay (Waqas Mehmood)',
            'pkAccountNumber' => '03033111126',
            'pkIban' => '',
            'showAnnouncement' => true,
            'announcementText' => 'AuditPulse V2.0: 4-Pillar SEO, Local GBP Competitor Gap & Executive PDF Reports are now live!',
            'latestVersion' => '2.0.2',
            'remoteConfigUrl' => 'https://waqasmehmood.com/auditpulse-config.json',
            'updatedAt' => now()->timestamp * 1000,
        ];
    }

    public function getConfig(): JsonResponse
    {
        $publicConfigPath = public_path('auditpulse-config.json');
        if (File::exists($publicConfigPath)) {
            $decoded = json_decode(File::get($publicConfigPath), true);
            if (is_array($decoded)) {
                return response()->json(array_merge($this->defaultConfig(), $decoded));
            }
        }
        return response()->json($this->defaultConfig());
    }

    public function saveConfig(Request $request): JsonResponse
    {
        $envKey = env('ADMIN_SECRET_KEY');
        $adminSecret = (!$envKey || $envKey === 'waqas2026') ? 'Noorulhuda@112299' : $envKey;
        $key = $request->header('X-Admin-Key') ?? $request->input('admin_key');

        if ($key !== $adminSecret) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized admin session.'
            ], 401);
        }

        $payload = array_merge($this->defaultConfig(), $request->only([
            'onpage', 'technical', 'offpage', 'local', 'ads', 'youtube',
            'v3LocalRankCheck', 'v3ServicePages', 'v3LocalAeo',
            'v4ReviewsHub', 'v4AdsStudio', 'v4YoutubeStudio',
            'report',
            'patreonBanner', 'patreonUrl', 'patreonCtaText',
            'intlSupportEnabled', 'intlSupportUrl', 'pkAccountLabel', 'pkAccountNumber', 'pkIban',
            'showAnnouncement', 'announcementText', 'latestVersion', 'remoteConfigUrl'
        ]));
        $payload['updatedAt'] = now()->timestamp * 1000;

        $json = json_encode($payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

        // Save to Laravel public/ AND project root (for Apache direct delivery)
        File::put(public_path('auditpulse-config.json'), $json);
        $rootPath = base_path('../auditpulse-config.json');
        if (File::isDirectory(dirname($rootPath))) {
            File::put($rootPath, $json);
        }

        return response()->json([
            'success' => true,
            'message' => 'Live config updated for all extension users!',
            'config' => $payload
        ]);
    }

    public function recordTelemetry(Request $request): JsonResponse
    {
        $telemetryPath = storage_path('app/auditpulse-telemetry.json');
        $data = [
            'installs' => [],
            'popupImpressions' => 0,
            'dashboardImpressions' => 0,
            'moduleViews' => [],
        ];

        if (File::exists($telemetryPath)) {
            $decoded = json_decode(File::get($telemetryPath), true);
            if (is_array($decoded)) {
                $data = array_merge($data, $decoded);
            }
        }

        $installId = substr((string) $request->input('installId', 'anon'), 0, 40);
        $surface = (string) $request->input('surface', 'popup');
        $module = (string) $request->input('module', '');

        if ($installId && !in_array($installId, $data['installs'], true)) {
            $data['installs'][] = $installId;
        }
        if ($surface === 'popup' && !$module) {
            $data['popupImpressions']++;
        } elseif ($surface === 'dashboard' && !$module) {
            $data['dashboardImpressions']++;
        }
        if ($module) {
            $data['moduleViews'][$module] = ($data['moduleViews'][$module] ?? 0) + 1;
        }

        File::put($telemetryPath, json_encode($data, JSON_PRETTY_PRINT));

        return response()->json(['success' => true]);
    }

    public function getTelemetry(Request $request): JsonResponse
    {
        $envKey = env('ADMIN_SECRET_KEY');
        $adminSecret = (!$envKey || $envKey === 'waqas2026') ? 'Noorulhuda@112299' : $envKey;
        $key = $request->header('X-Admin-Key') ?? $request->input('admin_key');

        if ($key !== $adminSecret) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 401);
        }

        $telemetryPath = storage_path('app/auditpulse-telemetry.json');
        if (File::exists($telemetryPath)) {
            $decoded = json_decode(File::get($telemetryPath), true);
            if (is_array($decoded)) {
                return response()->json([
                    'success' => true,
                    'totalInstalls' => count($decoded['installs'] ?? []),
                    'popupImpressions' => $decoded['popupImpressions'] ?? 0,
                    'dashboardImpressions' => $decoded['dashboardImpressions'] ?? 0,
                    'moduleViews' => $decoded['moduleViews'] ?? [],
                ]);
            }
        }

        return response()->json([
            'success' => true,
            'totalInstalls' => 0,
            'popupImpressions' => 0,
            'dashboardImpressions' => 0,
            'moduleViews' => [],
        ]);
    }
}
