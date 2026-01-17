"use client";

import { cn } from "@/lib/utils";
import { CheckCircle, Circle, Clock } from "lucide-react";

interface TimelineProps {
    steps: {
        id: string;
        title: string;
        date?: string;
        status: "completed" | "current" | "pending" | "error";
    }[];
}

export function Timeline({ steps }: TimelineProps) {
    return (
        <div className="space-y-8">
            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 top-0 h-full w-0.5 bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />

                <ul className="space-y-6">
                    {steps.map((step, stepIdx) => (
                        <li key={step.id} className="relative flex gap-x-4">
                            <div
                                className={cn(
                                    "absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full ring-8 ring-white dark:ring-zinc-950",
                                    step.status === "completed" ? "bg-green-500" :
                                        step.status === "current" ? "bg-blue-600" :
                                            step.status === "error" ? "bg-red-500" :
                                                "bg-zinc-200 dark:bg-zinc-800"
                                )}
                            >
                                {step.status === "completed" ? (
                                    <CheckCircle className="h-5 w-5 text-white" aria-hidden="true" />
                                ) : step.status === "current" ? (
                                    <Clock className="h-5 w-5 text-white" aria-hidden="true" />
                                ) : (
                                    <Circle className="h-5 w-5 text-zinc-400 dark:text-zinc-600" aria-hidden="true" />
                                )}
                            </div>
                            <div className="flex-1 py-0.5 pl-10">
                                <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                    {step.title}
                                </div>
                                {step.date && (
                                    <p className="mt-1 text-xs text-zinc-500">
                                        {step.date}
                                    </p>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
