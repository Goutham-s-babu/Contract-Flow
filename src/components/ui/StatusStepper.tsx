"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface StatusStepperProps {
    steps: { label: string; value: string }[];
    currentStep: string;
}

export function StatusStepper({ steps, currentStep }: StatusStepperProps) {
    const currentIndex = steps.findIndex(s => s.value === currentStep);

    // Handle Revoked status effectively as a "failed branch" but here we just show it plainly or maybe handle differently?
    // For now, if revoked, it might not match any step or we can treat it as separate. 
    // Assuming standard flow for the stepper.

    return (
        <div className="w-full">
            <div className="flex items-center justify-between relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-zinc-200 dark:bg-zinc-800 -z-10" />

                {steps.map((step, index) => {
                    const isCompleted = index <= currentIndex;
                    const isCurrent = index === currentIndex;

                    return (
                        <div key={step.value} className="flex flex-col items-center gap-2 bg-white dark:bg-zinc-950 px-2">
                            <div
                                className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors",
                                    isCompleted
                                        ? "bg-zinc-900 border-zinc-900 text-white dark:bg-zinc-50 dark:border-zinc-50 dark:text-zinc-900"
                                        : "bg-white border-zinc-300 text-zinc-300 dark:bg-zinc-950 dark:border-zinc-700"
                                )}
                            >
                                {isCompleted ? <Check className="h-4 w-4" /> : <span className="text-xs">{index + 1}</span>}
                            </div>
                            <span className={cn(
                                "text-xs font-medium",
                                isCurrent ? "text-zinc-900 dark:text-zinc-50" : "text-zinc-500"
                            )}>
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
