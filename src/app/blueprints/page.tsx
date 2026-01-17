"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Plus, FileText, Calendar } from "lucide-react";

export default function BlueprintsPage() {
    const { blueprints, deleteBlueprint } = useStore();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Blueprints</h2>
                    <p className="text-zinc-500 dark:text-zinc-400">Manage your contract templates.</p>
                </div>
                <Link href="/blueprints/new">
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" /> New Blueprint
                    </Button>
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {blueprints.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center rounded-lg border border-dashed border-zinc-200 p-12 text-center dark:border-zinc-800">
                        <div className="rounded-full bg-zinc-100 p-4 dark:bg-zinc-800">
                            <FileText className="h-8 w-8 text-zinc-400" />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">No blueprints yet</h3>
                        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                            Create your first contract blueprint to get started.
                        </p>
                        <Link href="/blueprints/new" className="mt-4">
                            <Button variant="secondary">Create Blueprint</Button>
                        </Link>
                    </div>
                ) : (
                    blueprints.map((blueprint) => (
                        <Card key={blueprint.id} className="group relative flex flex-col justify-between overflow-hidden transition-all hover:border-zinc-300 hover:shadow-md dark:hover:border-zinc-700">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <CardTitle className="line-clamp-1">{blueprint.name}</CardTitle>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            {new Date(blueprint.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <Badge variant="secondary">{blueprint.fields.length} Fields</Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="line-clamp-2 text-sm text-zinc-600 dark:text-zinc-300 min-h-[40px]">
                                    {blueprint.description || "No description provided."}
                                </p>
                                <div className="flex justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                                    <Link href={`/blueprints/${blueprint.id}/edit`}>
                                        <Button variant="ghost" size="sm">
                                            Edit
                                        </Button>
                                    </Link>
                                    <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600" onClick={() => deleteBlueprint(blueprint.id)}>
                                        Delete
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
