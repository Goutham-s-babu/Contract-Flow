"use client";

import { useStore } from "@/context/StoreContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Activity, FileText, CheckCircle, Clock } from "lucide-react";

export default function DashboardPage() {
    const { contracts, blueprints } = useStore();

    const totalContracts = contracts.length;
    const pendingContracts = contracts.filter((c) => c.status === "PENDING").length;
    const signedContracts = contracts.filter((c) => c.status === "SIGNED").length;

    const stats = [
        {
            title: "Total Contracts",
            value: totalContracts,
            icon: FileText,
            description: "All time contracts generated",
        },
        {
            title: "Pending Approval",
            value: pendingContracts,
            icon: Clock,
            description: "Awaiting review or signature",
        },
        {
            title: "Signed",
            value: signedContracts,
            icon: CheckCircle,
            description: "Successfully executed",
        },
        {
            title: "Active Blueprints",
            value: blueprints.length,
            icon: Activity,
            description: "Available templates",
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Dashboard</h2>
                <p className="text-zinc-500 dark:text-zinc-400">Overview of your contract management system.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{stat.value}</div>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                {stat.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {contracts.length === 0 ? (
                            <p className="text-sm text-zinc-500">No recent activity.</p>
                        ) : (
                            <div className="space-y-4">
                                {contracts.slice(0, 5).map(contract => (
                                    <div key={contract.id} className="flex items-center">
                                        <div className="ml-4 space-y-1">
                                            <p className="text-sm font-medium leading-none">{contract.id}</p>
                                            <p className="text-sm text-zinc-500">{contract.status}</p>
                                        </div>
                                        <div className="ml-auto font-medium">
                                            {new Date(contract.updatedAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
