import { ContractActivity } from "@/lib/types";
import { format } from "date-fns"; // Assuming date-fns might be used, or just native Intl
import { Activity, CheckCircle, FileEdit, Flag, Lock, PlusCircle, Send, XCircle } from "lucide-react";

interface AuditLogListProps {
    activities: ContractActivity[];
}

export function AuditLogList({ activities }: AuditLogListProps) {
    const getIcon = (type: string) => {
        switch (type) {
            case "CREATED": return <PlusCircle className="h-4 w-4 text-blue-500" />;
            case "APPROVED": return <CheckCircle className="h-4 w-4 text-green-500" />;
            case "SENT": return <Send className="h-4 w-4 text-orange-500" />;
            case "SIGNED": return <Activity className="h-4 w-4 text-purple-500" />;
            case "LOCKED": return <Lock className="h-4 w-4 text-zinc-500" />;
            case "REVOKED": return <XCircle className="h-4 w-4 text-red-500" />;
            case "FIELD_UPDATED": return <FileEdit className="h-4 w-4 text-zinc-400" />;
            default: return <Flag className="h-4 w-4 text-zinc-400" />;
        }
    };

    return (
        <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
                <Activity className="h-5 w-5" /> Audit Log
            </h3>
            <div className="space-y-0 relative border-l border-zinc-200 dark:border-zinc-800 ml-2">
                {activities.map((log) => (
                    <div key={log.id} className="mb-6 ml-6 relative">
                        <span className="absolute -left-[31px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-zinc-950 ring-1 ring-zinc-200 dark:ring-zinc-800">
                            {getIcon(log.type)}
                        </span>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                {log.message}
                            </p>
                            <time className="text-xs text-zinc-500 tabular-nums">
                                {new Date(log.timestamp).toLocaleString()}
                            </time>
                        </div>
                        <p className="text-xs text-zinc-500 mt-0.5">
                            by {log.actor}
                        </p>
                    </div>
                ))}
                {activities.length === 0 && (
                    <p className="ml-6 text-sm text-zinc-500">No activity recorded.</p>
                )}
            </div>
        </div>
    );
}
