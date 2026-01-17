import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

interface DialogProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    className?: string;
    footer?: React.ReactNode;
}

export function Dialog({
    isOpen,
    onClose,
    title,
    children,
    className,
    footer,
}: DialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            if (!dialog.open) {
                dialog.showModal();
            }
        } else {
            if (dialog.open) {
                dialog.close();
            }
        }
    }, [isOpen]);

    // Handle clicking outside to close
    const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
        if (e.target === dialogRef.current) {
            onClose();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className={cn(
                "backdrop:bg-black/50 overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all dark:bg-zinc-900 w-full max-w-lg p-0",
                className
            )}
            onClick={handleBackdropClick}
            onCancel={onClose}
        >
            <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
                    <h3 className="text-lg font-medium leading-6 text-zinc-900 dark:text-gray-100">
                        {title}
                    </h3>
                    <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
                        <span className="sr-only">Close</span>
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </Button>
                </div>
                <div className="px-6 py-4">{children}</div>
                {footer && (
                    <div className="bg-zinc-50 px-6 py-3 flex justify-end gap-2 border-t border-zinc-200 dark:bg-zinc-800/50 dark:border-zinc-700">
                        {footer}
                    </div>
                )}
            </div>
        </dialog>
    );
}
