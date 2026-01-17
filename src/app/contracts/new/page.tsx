"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { Blueprint, Contract, ContractStatus } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function NewContractPage() {
    const router = useRouter();
    const { blueprints, createContract } = useStore();

    const [selectedBlueprintId, setSelectedBlueprintId] = useState<string>("");
    const [formData, setFormData] = useState<Record<string, string | number>>({});

    const selectedBlueprint = blueprints.find(b => b.id === selectedBlueprintId);

    const handleInputChange = (key: string, value: string | number) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const calculateProgress = () => {
        if (!selectedBlueprint) return 0;
        const requiredFields = selectedBlueprint.fields.filter(f => f.required);
        if (requiredFields.length === 0) return 100;
        const filledRequired = requiredFields.filter(f => formData[f.key] !== undefined && formData[f.key] !== "");
        return Math.round((filledRequired.length / requiredFields.length) * 100);
    };

    const handleCreate = () => {
        if (!selectedBlueprint) return;

        // Validate required fields
        const missing = selectedBlueprint.fields
            .filter(f => f.required && !formData[f.key])
            .map(f => f.label);

        if (missing.length > 0) {
            alert(`Missing required fields: ${missing.join(", ")}`);
            return;
        }

        const newContract: Contract = {
            id: crypto.randomUUID(),
            blueprintId: selectedBlueprint.id,
            status: "CREATED",
            data: formData,
            logs: [
                {
                    id: crypto.randomUUID(),
                    timestamp: new Date().toISOString(),
                    action: "Contract Created",
                    actor: "User",
                }
            ],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        createContract(newContract);
        router.push(`/contracts/${newContract.id}`);
    };

    if (blueprints.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center">
                <h3 className="text-xl font-semibold">No Blueprints available</h3>
                <p className="text-zinc-500 mt-2">You need to create a blueprint before you can generate a contract.</p>
                <Link href="/blueprints/new" className="mt-4">
                    <Button>Create Blueprint</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/contracts">
                    <Button variant="ghost" size="sm" className="-ml-2">
                        <ArrowLeft className="h-4 w-4 mr-1" /> Back
                    </Button>
                </Link>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Generate Contract</h2>
            </div>

            {!selectedBlueprint ? (
                <Card>
                    <CardHeader>
                        <CardTitle>Select a Blueprint</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                        {blueprints.map(bp => (
                            <div
                                key={bp.id}
                                onClick={() => setSelectedBlueprintId(bp.id)}
                                className="cursor-pointer rounded-lg border border-zinc-200 p-4 hover:bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-900 transition-all"
                            >
                                <h3 className="font-semibold">{bp.name}</h3>
                                <p className="text-sm text-zinc-500">{bp.fields.length} fields</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            ) : (
                <>
                    <div className="flex items-center justify-between bg-zinc-100 p-4 rounded-lg dark:bg-zinc-800">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold">{selectedBlueprint.name}</span>
                            <Button variant="ghost" size="sm" onClick={() => {
                                setSelectedBlueprintId("");
                                setFormData({});
                            }}>Change</Button>
                        </div>
                        <div className="text-sm text-zinc-500">
                            Completion: {calculateProgress()}%
                        </div>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Contract Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {selectedBlueprint.fields.map((field) => (
                                <div key={field.id} className="space-y-2">
                                    <Input
                                        label={field.label + (field.required ? " *" : "")}
                                        type={field.type === 'textarea' ? 'text' : field.type} // Simple fallback for now
                                        placeholder={`Enter ${field.label}`}
                                        required={field.required}
                                        onChange={(e) => handleInputChange(field.key, e.target.value)}
                                        value={formData[field.key] || ""}
                                    />
                                </div>
                            ))}

                            <div className="pt-4 flex justify-end">
                                <Button onClick={handleCreate} className="gap-2">
                                    <Save className="h-4 w-4" /> Create Contract
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </>
            )}
        </div>
    );
}
