"use client";

import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Plus, Search, FileText, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Contract, ContractStatus } from "@/lib/types";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/Table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

export default function ContractsPage() {
    const { contracts, blueprints, deleteContract } = useStore();
    const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "SIGNED">("ALL");
    const [search, setSearch] = useState("");

    const getBlueprintName = (id: string) => {
        return blueprints.find((b) => b.id === id)?.name || "Unknown Blueprint";
    };

    const getStatusVariant = (status: ContractStatus) => {
        switch (status) {
            case "CREATED":
                return "default";
            case "APPROVED":
                return "success";
            case "SENT":
                return "warning";
            case "SIGNED":
                return "secondary"; // Blue/Complete
            case "REVOKED":
                return "destructive";
            default:
                return "outline";
        }
    };

    const filteredContracts = contracts.filter((c) => {
        const matchesSearch = c.id.toLowerCase().includes(search.toLowerCase()) ||
            getBlueprintName(c.blueprintId).toLowerCase().includes(search.toLowerCase());

        if (!matchesSearch) return false;

        if (filter === "ALL") return true;
        if (filter === "ACTIVE") return ["CREATED", "APPROVED", "SENT"].includes(c.status);
        if (filter === "SIGNED") return c.status === "SIGNED";

        return true;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Contracts</h1>
                    <p className="text-zinc-500 dark:text-zinc-400">Manage and track all your agreements.</p>
                </div>
                <Link href="/contracts/new">
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" /> New Contract
                    </Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
                            {(["ALL", "ACTIVE", "SIGNED"] as const).map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setFilter(tab)}
                                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${filter === tab
                                        ? "bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 shadow-sm"
                                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                                        }`}
                                >
                                    {tab.charAt(0) + tab.slice(1).toLowerCase()}
                                </button>
                            ))}
                        </div>
                        <div className="relative w-full sm:w-64">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Search contracts..."
                                className="w-full h-9 pl-9 rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {filteredContracts.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 mb-4">
                                <FileText className="h-6 w-6 text-zinc-400" />
                            </div>
                            <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-50">No contracts found</h3>
                            <p className="text-zinc-500 mt-1">
                                {contracts.length === 0
                                    ? "Get started by creating your first contract."
                                    : "Try adjusting your search or filters."}
                            </p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Contract Name</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Created</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredContracts.map((contract) => (
                                    <TableRow key={contract.id}>
                                        <TableCell className="font-medium">
                                            <div className="flex flex-col">
                                                <span>{getBlueprintName(contract.blueprintId)}</span>
                                                <span className="text-xs text-zinc-500 font-mono">#{contract.id.substring(0, 8)}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={getStatusVariant(contract.status)}>
                                                {contract.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {new Date(contract.createdAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link href={`/contracts/${contract.id}`}>
                                                    <Button variant="ghost" size="sm">
                                                        View
                                                    </Button>
                                                </Link>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                                    onClick={() => deleteContract(contract.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
