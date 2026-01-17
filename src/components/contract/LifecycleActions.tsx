import { Button } from "@/components/ui/Button";
import { ContractStatus } from "@/lib/types";
import { Check, Lock, RotateCcw, Send, XCircle, PenTool } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/context/StoreContext";

interface LifecycleActionsProps {
    contractId: string;
    status: ContractStatus;
}

export function LifecycleActions({ contractId, status }: LifecycleActionsProps) {
    const { transitionContractStatus } = useStore();

    const handleAction = (action: ContractStatus, successMessage: string, confirmMsg?: string) => {
        if (confirmMsg && !window.confirm(confirmMsg)) return;

        try {
            transitionContractStatus(contractId, action);
            toast.success(successMessage);
        } catch (error) {
            toast.error("Action failed");
        }
    };

    if (status === "REVOKED") return null;

    return (
        <div className="flex flex-wrap gap-2">
            {status === "CREATED" && (
                <>
                    <Button
                        className="flex-1 sm:flex-none gap-2 bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => handleAction("APPROVED", "Contract approved!")}
                    >
                        <Check className="h-4 w-4" /> To Approval
                    </Button>
                    <Button
                        variant="danger"
                        className="flex-1 sm:flex-none gap-2"
                        onClick={() => handleAction("REVOKED", "Contract revoked.", "Are you sure you want to revoke this contract?")}
                    >
                        <XCircle className="h-4 w-4" /> Revoke
                    </Button>
                </>
            )}

            {status === "APPROVED" && (
                <Button
                    className="flex-1 sm:flex-none gap-2 bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={() => handleAction("SENT", "Contract sent to client!")}
                >
                    <Send className="h-4 w-4" /> Send to Client
                </Button>
            )}

            {status === "SENT" && (
                <>
                    <Button
                        className="flex-1 sm:flex-none gap-2 bg-purple-600 hover:bg-purple-700 text-white"
                        onClick={() => handleAction("SIGNED", "Contract signed!")}
                    >
                        <PenTool className="h-4 w-4" /> Mark Signed
                    </Button>
                    <Button
                        variant="danger"
                        className="flex-1 sm:flex-none gap-2"
                        onClick={() => handleAction("REVOKED", "Contract revoked.", "Are you sure you want to revoke this contract?")}
                    >
                        <XCircle className="h-4 w-4" /> Revoke
                    </Button>
                </>
            )}

            {status === "SIGNED" && (
                <Button
                    className="flex-1 sm:flex-none gap-2 bg-zinc-800 hover:bg-zinc-900 text-white"
                    onClick={() => handleAction("LOCKED", "Contract locked!", "Locking this contract will prevent further edits. Continue?")}
                >
                    <Lock className="h-4 w-4" /> Lock Contract
                </Button>
            )}

            {status === "LOCKED" && (
                <span className="text-sm text-zinc-500 flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                    <Lock className="h-3 w-3" /> Locked
                </span>
            )}
        </div>
    );
}
