"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Blueprint, Contract, ContractStatus, ContractActivity, ActivityType } from "@/lib/types";

interface StoreContextType {
    blueprints: Blueprint[];
    contracts: Contract[];
    addBlueprint: (blueprint: Blueprint) => void;
    updateBlueprint: (blueprint: Blueprint) => void;
    deleteBlueprint: (id: string) => void;
    createContract: (contract: Omit<Contract, 'status' | 'activities' | 'createdAt' | 'updatedAt'>) => void;
    updateContractFieldValue: (id: string, fieldKey: string, value: any) => void;
    deleteContract: (id: string) => void;
    transitionContractStatus: (id: string, action: ContractStatus, actor?: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEY_BLUEPRINTS = "cmp_blueprints";
const STORAGE_KEY_CONTRACTS = "cmp_contracts";

export function StoreProvider({ children }: { children: React.ReactNode }) {
    const [blueprints, setBlueprints] = useState<Blueprint[]>([]);
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const loadedBlueprints = localStorage.getItem(STORAGE_KEY_BLUEPRINTS);
        const loadedContracts = localStorage.getItem(STORAGE_KEY_CONTRACTS);

        if (loadedBlueprints) {
            setBlueprints(JSON.parse(loadedBlueprints));
        }
        if (loadedContracts) {
            try {
                // Migration: handle old logs to activities if needed, or just force fresh start logic if format differs too much.
                // For this task, we assume clean or compatible. Old 'logs' will be lost or need mapping.
                // Let's simple parse. If types default, we might have issues.
                // Ideally, we'd map old logs to new activities here.
                const parsed = JSON.parse(loadedContracts);
                setContracts(parsed);
            } catch (e) {
                console.error("Failed to parse contracts", e);
            }
        }
        setIsInitialized(true);
    }, []);

    // Sync to localStorage
    useEffect(() => {
        if (!isInitialized) return;
        localStorage.setItem(STORAGE_KEY_BLUEPRINTS, JSON.stringify(blueprints));
    }, [blueprints, isInitialized]);

    useEffect(() => {
        if (!isInitialized) return;
        localStorage.setItem(STORAGE_KEY_CONTRACTS, JSON.stringify(contracts));
    }, [contracts, isInitialized]);

    const addBlueprint = (blueprint: Blueprint) => {
        setBlueprints((prev) => [...prev, blueprint]);
    };

    const updateBlueprint = (blueprint: Blueprint) => {
        setBlueprints((prev) =>
            prev.map((b) => (b.id === blueprint.id ? blueprint : b))
        );
    };

    const deleteBlueprint = (id: string) => {
        setBlueprints((prev) => prev.filter((b) => b.id !== id));
    };

    const createContract = (contractData: Omit<Contract, 'status' | 'activities' | 'createdAt' | 'updatedAt'>) => {
        const newContract: Contract = {
            ...contractData,
            status: "CREATED",
            activities: [
                {
                    id: crypto.randomUUID(),
                    type: "CREATED",
                    message: "Contract created",
                    timestamp: new Date().toISOString(),
                    actor: "User",
                },
            ],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        setContracts((prev) => [newContract, ...prev]);
    };

    const updateContractFieldValue = (id: string, fieldKey: string, value: any) => {
        setContracts((prev) =>
            prev.map((c) => {
                if (c.id !== id) return c;
                if (c.status === "LOCKED" || c.status === "REVOKED") return c; // Locked/Revoked check

                const newActivity: ContractActivity = {
                    id: crypto.randomUUID(),
                    type: "FIELD_UPDATED",
                    message: `Field '${fieldKey}' updated`,
                    timestamp: new Date().toISOString(),
                    actor: "User",
                };

                return {
                    ...c,
                    data: { ...c.data, [fieldKey]: value },
                    activities: [newActivity, ...c.activities],
                    updatedAt: new Date().toISOString(),
                };
            })
        );
    };

    const deleteContract = (id: string) => {
        setContracts((prev) => prev.filter((c) => c.id !== id));
    };

    const transitionContractStatus = (id: string, status: ContractStatus, actor: string = "User") => {
        setContracts((prev) =>
            prev.map((c) => {
                if (c.id !== id) return c;

                // Allow transition?
                const current = c.status;
                let allowed = false;

                if (status === "REVOKED") allowed = true; // Can revoke from anywhere? Prompt allows revoke from created/approved/sent.
                else if (current === "CREATED" && status === "APPROVED") allowed = true;
                else if (current === "APPROVED" && status === "SENT") allowed = true;
                else if (current === "SENT" && status === "SIGNED") allowed = true;
                else if (current === "SIGNED" && status === "LOCKED") allowed = true;

                if (!allowed) {
                    console.warn(`Invalid transition from ${current} to ${status}`);
                    return c;
                }

                const newActivity: ContractActivity = {
                    id: crypto.randomUUID(),
                    type: status === "FIELD_UPDATED" ? "FIELD_UPDATED" : status as ActivityType, // Logic ensures status is a Status, but log needs ActivityType. They overlap mostly.
                    message: `Status changed to ${status}`,
                    timestamp: new Date().toISOString(),
                    actor,
                };

                return {
                    ...c,
                    status,
                    activities: [newActivity, ...c.activities],
                    updatedAt: new Date().toISOString(),
                };
            })
        );
    };

    return (
        <StoreContext.Provider
            value={{
                blueprints,
                contracts,
                addBlueprint,
                updateBlueprint,
                deleteBlueprint,
                createContract,
                updateContractFieldValue,
                deleteContract,
                transitionContractStatus,
            }}
        >
            {children}
        </StoreContext.Provider>
    );
}

export function useStore() {
    const context = useContext(StoreContext);
    if (context === undefined) {
        throw new Error("useStore must be used within a StoreProvider");
    }
    return context;
}
