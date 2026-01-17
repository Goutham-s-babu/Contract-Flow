export type FieldType = "text" | "number" | "date" | "checkbox" | "signature";

export interface BlueprintField {
    id: string;
    label: string;
    key: string;
    type: FieldType;
    required: boolean;
}

export interface Blueprint {
    id: string;
    name: string;
    description: string;
    fields: BlueprintField[];
    createdAt: string;
}

export type ContractStatus = "CREATED" | "APPROVED" | "SENT" | "SIGNED" | "LOCKED" | "REVOKED";

export type ActivityType = "CREATED" | "APPROVED" | "SENT" | "SIGNED" | "LOCKED" | "REVOKED" | "FIELD_UPDATED";

export interface ContractActivity {
    id: string;
    type: ActivityType;
    message: string;
    timestamp: string;
    actor: string;
}

export interface Contract {
    id: string;
    blueprintId: string;
    data: Record<string, any>;
    status: ContractStatus;
    activities: ContractActivity[];
    createdAt: string;
    updatedAt: string;
}
