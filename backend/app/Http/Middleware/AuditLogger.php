<?php

namespace App\Http\Middleware;

use App\Models\AuditLog;
use Closure;
use Illuminate\Http\Request;

class AuditLogger
{
    /**
     * Actions that should be auto-logged from the request context.
     * Primarily used as a utility; controllers call AuditLog::create directly for precision.
     */
    public static function log(
        string $action,
        string $entityType,
        ?int $entityId = null,
        ?array $oldValues = null,
        ?array $newValues = null
    ): void {
        try {
            AuditLog::create([
                'user_id'     => auth()->id(),
                'action'      => $action,
                'entity_type' => $entityType,
                'entity_id'   => $entityId,
                'old_values'  => $oldValues,
                'new_values'  => $newValues,
                'ip_address'  => request()->ip(),
            ]);
        } catch (\Exception $e) {
            // Non-blocking — never break the main flow due to logging
        }
    }

    public function handle(Request $request, Closure $next)
    {
        return $next($request);
    }
}
