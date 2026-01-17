"use client";

import { use, useEffect, useState } from "react";
import BlueprintEditor from "@/components/blueprints/BlueprintEditor";
import { useStore } from "@/context/StoreContext";
import { Blueprint } from "@/lib/types";

export default function EditBlueprintPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { blueprints } = useStore();
    const [blueprint, setBlueprint] = useState<Blueprint | null>(null);

    useEffect(() => {
        if (blueprints.length > 0) {
            const found = blueprints.find((b) => b.id === id);
            if (found) {
                setBlueprint(found);
            }
        }
    }, [id, blueprints]);

    if (!blueprint) {
        return <div className="p-8 text-center">Loading...</div>;
    }

    return <BlueprintEditor initialData={blueprint} />;
}
