"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { Blueprint, BlueprintField, FieldType } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableFieldItem } from "./SortableFieldItem";

interface BlueprintEditorProps {
    initialData?: Blueprint;
}

export default function BlueprintEditor({ initialData }: BlueprintEditorProps) {
    const router = useRouter();
    const { addBlueprint, updateBlueprint } = useStore();

    const [name, setName] = useState(initialData?.name || "");
    const [description, setDescription] = useState(initialData?.description || "");
    const [fields, setFields] = useState<BlueprintField[]>(initialData?.fields || []);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleAddField = () => {
        const newField: BlueprintField = {
            id: crypto.randomUUID(),
            label: "",
            key: "",
            type: "text",
            required: false,
        };
        setFields([...fields, newField]);
    };

    const handleUpdateField = (id: string, updates: Partial<BlueprintField>) => {
        setFields(fields.map((f) => (f.id === id ? { ...f, ...updates } : f)));
    };

    const handleDeleteField = (id: string) => {
        setFields(fields.filter((f) => f.id !== id));
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            setFields((items) => {
                const oldIndex = items.findIndex((i) => i.id === active.id);
                const newIndex = items.findIndex((i) => i.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const handleSave = () => {
        if (!name.trim()) {
            alert("Blueprint name is required");
            return;
        }

        if (fields.length === 0) {
            alert("At least one field is required");
            return;
        }

        // Auto-generate keys if missing
        const processedFields = fields.map(f => ({
            ...f,
            key: f.key.trim() || f.label.toLowerCase().replace(/\s+/g, "_") || `field_${f.id.substring(0, 4)}`
        }));

        if (initialData) {
            const updatedBlueprint: Blueprint = {
                ...initialData,
                name,
                description,
                fields: processedFields,
                // keep original createdAt and id
            };
            updateBlueprint(updatedBlueprint);
        } else {
            const newBlueprint: Blueprint = {
                id: crypto.randomUUID(),
                name,
                description,
                fields: processedFields,
                createdAt: new Date().toISOString(),
            };
            addBlueprint(newBlueprint);
        }

        router.push("/blueprints");
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            <div className="flex items-center gap-4">
                <Link href="/blueprints">
                    <Button variant="ghost" size="sm" className="-ml-2">
                        <ArrowLeft className="h-4 w-4 mr-1" /> Back
                    </Button>
                </Link>
                <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {initialData ? "Edit Blueprint" : "Create Blueprint"}
                </h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Blueprint Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Input
                        label="Name *"
                        placeholder="e.g. NDA, Service Agreement"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Description</label>
                        <textarea
                            className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                            rows={3}
                            placeholder="Optional description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Form Fields</h2>
                    <Button onClick={handleAddField} size="sm" className="gap-2">
                        <Plus className="h-4 w-4" /> Add Field
                    </Button>
                </div>

                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={fields.map(f => f.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <div className="space-y-4">
                            {fields.length === 0 && (
                                <div className="text-center py-12 border-2 border-dashed border-zinc-200 rounded-lg dark:border-zinc-800">
                                    <p className="text-zinc-500">No fields added yet. Click "Add Field" to start.</p>
                                </div>
                            )}

                            {fields.map((field) => (
                                <SortableFieldItem key={field.id} id={field.id}>
                                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 space-y-4">
                                        <div className="grid gap-4 md:grid-cols-2">
                                            <Input
                                                label="Label"
                                                placeholder="Field Label"
                                                value={field.label}
                                                onChange={(e) => handleUpdateField(field.id, { label: e.target.value })}
                                            />
                                            <div className="space-y-1">
                                                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Type</label>
                                                <select
                                                    className="w-full h-10 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                                                    value={field.type}
                                                    onChange={(e) => handleUpdateField(field.id, { type: e.target.value as FieldType })}
                                                >
                                                    <option value="text">Text</option>
                                                    <option value="textarea">Long Text</option>
                                                    <option value="number">Number</option>
                                                    <option value="date">Date</option>
                                                    <option value="checkbox">Checkbox</option>
                                                    <option value="signature">Signature</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="grid gap-4 md:grid-cols-2">
                                            <Input
                                                label="Key (optional)"
                                                placeholder="auto_generated"
                                                value={field.key}
                                                onChange={(e) => handleUpdateField(field.id, { key: e.target.value })}
                                            />
                                            <div className="flex items-center gap-4 pt-8">
                                                <label className="flex items-center gap-2 text-sm cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:ring-offset-zinc-900"
                                                        checked={field.required}
                                                        onChange={(e) => handleUpdateField(field.id, { required: e.target.checked })}
                                                    />
                                                    Required Field
                                                </label>
                                                <div className="flex-1" />
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => handleDeleteField(field.id)}
                                                    className="gap-2"
                                                >
                                                    <Trash2 className="h-4 w-4" /> Remove
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </SortableFieldItem>
                            ))}
                        </div>
                    </SortableContext>
                </DndContext>
            </div>

            <div className="flex justify-end pt-6">
                <Button onClick={handleSave} size="lg" className="w-full md:w-auto">
                    Save Blueprint
                </Button>
            </div>
        </div>
    );
}
