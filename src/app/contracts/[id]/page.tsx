"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { Contract, ContractStatus } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ArrowLeft, Trash2, AlertTriangle, CheckCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { StatusTimeline } from "@/components/contract/StatusTimeline";
import { LifecycleActions } from "@/components/contract/LifecycleActions";
import { AuditLogList } from "@/components/contract/AuditLogList";

export default function ContractDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const { contracts, blueprints, deleteContract, updateContractFieldValue } = useStore();
    const [contract, setContract] = useState<Contract | null>(null);

    useEffect(() => {
        const found = contracts.find((c) => c.id === id);
        if (found) {
            setContract(found);
        }
    }, [id, contracts]);

    if (!contract) {
        return <div className="p-8">Loading or not found...</div>;
    }

    const blueprint = blueprints.find((b) => b.id === contract.blueprintId);
    const isLocked = contract.status === "LOCKED" || contract.status === "REVOKED";

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-12 px-4 sm:px-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/contracts">
                        <Button variant="ghost" size="sm" className="-ml-2">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{blueprint?.name || "Contract"}</h1>
                        <p className="text-sm text-zinc-500 font-mono">ID: {contract.id.substring(0, 8)}...</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {!isLocked && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                            onClick={() => {
                                if (confirm("Are you sure you want to delete this contract? This action cannot be undone.")) {
                                    deleteContract(contract.id);
                                    router.push("/contracts");
                                }
                            }}
                        >
                            <Trash2 className="h-4 w-4 mr-2" /> Delete
                        </Button>
                    )}
                </div>
            </div>

            {/* Timeline */}
            <div className="py-8 px-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <StatusTimeline status={contract.status} />
            </div>

            {/* Actions Bar */}
            {!isLocked && contract.status !== "REVOKED" && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-lg border border-zinc-200 dark:border-zinc-800">
                    <div>
                        <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Quick Actions</h3>
                        <p className="text-xs text-zinc-500">Available transitions for current status</p>
                    </div>
                    <LifecycleActions contractId={contract.id} status={contract.status} />
                </div>
            )}
            {contract.status === 'REVOKED' && (
                <div className="p-4 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-900 flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5" />
                    <span className="font-medium">This contract has been Revoked and is no longer active.</span>
                </div>
            )}

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Content (Document View) */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Agreement Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="prose dark:prose-invert max-w-none">
                            <p className="text-sm text-zinc-500 italic mb-4">
                                This agreement is made between the parties as detailed below.
                            </p>

                            <div className="space-y-4">
                                {blueprint?.fields.map((field) => (
                                    <div key={field.id} className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4 last:border-0 items-start">
                                        <label className="font-medium text-zinc-700 dark:text-zinc-300 pt-2">
                                            {field.label}
                                        </label>
                                        <div className="sm:col-span-2">
                                            {isLocked ? (
                                                <div className="py-2 text-zinc-900 dark:text-zinc-100">
                                                    {field.type === 'checkbox' ? (
                                                        contract.data[field.key] ? "Checked" : "Unchecked"
                                                    ) : (
                                                        contract.data[field.key] || "—"
                                                    )}
                                                </div>
                                            ) : (
                                                field.type === 'checkbox' ? (
                                                    <div className="flex items-center h-10">
                                                        <input
                                                            type="checkbox"
                                                            checked={!!contract.data[field.key]}
                                                            onChange={(e) => updateContractFieldValue(contract.id, field.key, e.target.checked)}
                                                            className="h-4 w-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-600"
                                                        />
                                                    </div>
                                                ) : (
                                                    <input
                                                        type={field.type === 'number' ? 'number' : 'text'}
                                                        value={contract.data[field.key] || ""}
                                                        onChange={(e) => updateContractFieldValue(contract.id, field.key, e.target.value)}
                                                        className="block w-full rounded-md border-0 py-1.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:ring-zinc-700 dark:text-white"
                                                    />
                                                )
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {contract.status === "SIGNED" || contract.status === "LOCKED" ? (
                            <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-4">
                                <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                                <div>
                                    <h4 className="font-semibold text-green-900 dark:text-green-300">Legally Binding</h4>
                                    <p className="text-sm text-green-800 dark:text-green-400">
                                        This contract was signed on {new Date(contract.updatedAt).toLocaleDateString()}.
                                    </p>
                                </div>
                            </div>
                        ) : null}
                    </CardContent>
                </Card>

                {/* Sidebar (History/Audit) */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Audit Log</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AuditLogList activities={contract.activities} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
