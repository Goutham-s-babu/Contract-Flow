import { cn } from "@/lib/utils";
import { ContractStatus } from "@/lib/types";
import { CheckCircle, Circle, Lock } from "lucide-react";

interface StatusTimelineProps {
    status: ContractStatus;
}

const STEPS: { status: ContractStatus; label: string }[] = [
    { status: "CREATED", label: "Drafted" },
    { status: "APPROVED", label: "Approved" },
    { status: "SENT", label: "Sent" },
    { status: "SIGNED", label: "Signed" },
    { status: "LOCKED", label: "Locked" },
];

export function StatusTimeline({ status }: StatusTimelineProps) {
    const currentStepIndex = STEPS.findIndex((s) => s.status === status);
    const isRevoked = status === "REVOKED";

    return (
        <div className="w-full">
            {/* Mobile: Vertical */}
            <div className="flex flex-col gap-4 md:hidden">
                {STEPS.map((step, index) => {
                    const isCompleted = !isRevoked && index <= currentStepIndex;
                    const isCurrent = !isRevoked && index === currentStepIndex;

                    return (
                        <div key={step.status} className="flex items-center gap-3">
                            <div
                                className={cn(
                                    "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors",
                                    isCompleted
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-muted text-muted-foreground",
                                    isCurrent && "ring-2 ring-primary ring-offset-2"
                                )}
                            >
                                {step.status === "LOCKED" ? (
                                    <Lock className="h-4 w-4" />
                                ) : isCompleted ? (
                                    <CheckCircle className="h-4 w-4" />
                                ) : (
                                    <Circle className="h-4 w-4" />
                                )}
                            </div>
                            <span
                                className={cn(
                                    "text-sm font-medium",
                                    isCompleted ? "text-foreground" : "text-muted-foreground"
                                )}
                            >
                                {step.label}
                            </span>
                        </div>
                    );
                })}
                {isRevoked && (
                    <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-red-500 bg-red-500 text-white">
                            <span className="font-bold">!</span>
                        </div>
                        <span className="text-sm font-medium text-red-600">Revoked</span>
                    </div>
                )}
            </div>

            {/* Desktop: Horizontal */}
            <div className="hidden md:flex w-full items-center justify-between relative">
                <div className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-muted -z-10" />

                {STEPS.map((step, index) => {
                    const isCompleted = !isRevoked && index <= currentStepIndex;
                    const isCurrent = !isRevoked && index === currentStepIndex;

                    return (
                        <div key={step.status} className="flex flex-col items-center gap-2 bg-background px-2">
                            <div
                                className={cn(
                                    "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors",
                                    isCompleted
                                        ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
                                        : "border-zinc-200 bg-white text-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-700",
                                    isCurrent && "ring-4 ring-zinc-100 dark:ring-zinc-800"
                                )}
                            >
                                {step.status === "LOCKED" ? (
                                    <Lock className="h-5 w-5" />
                                ) : isCompleted ? (
                                    <CheckCircle className="h-5 w-5" />
                                ) : (
                                    <Circle className="h-5 w-5" />
                                )}
                            </div>
                            <span
                                className={cn(
                                    "text-xs font-semibold uppercase tracking-wider",
                                    isCompleted ? "text-zinc-900 dark:text-zinc-50" : "text-zinc-400 dark:text-zinc-600"
                                )}
                            >
                                {step.label}
                            </span>
                        </div>
                    );
                })}
                {isRevoked && (
                    <div className="flex flex-col items-center gap-2 bg-background px-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-red-600 bg-red-600 text-white">
                            <span className="font-bold">!</span>
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-red-600">REVOKED</span>
                    </div>
                )}
            </div>
        </div>
    );
}
