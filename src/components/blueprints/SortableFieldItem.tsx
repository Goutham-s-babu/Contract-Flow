"use client";

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { Button } from '../ui/Button';

interface SortableFieldItemProps {
    id: string;
    children: React.ReactNode;
}

export function SortableFieldItem({ id, children }: SortableFieldItemProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex items-start gap-2 group">
            <div
                {...attributes}
                {...listeners}
                className="mt-3 cursor-grab text-zinc-400 hover:text-zinc-600 active:cursor-grabbing"
            >
                <GripVertical className="h-5 w-5" />
            </div>
            <div className="flex-1">
                {children}
            </div>
        </div>
    );
}
