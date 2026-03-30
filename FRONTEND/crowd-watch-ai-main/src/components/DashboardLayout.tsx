import { Outlet, Navigate } from "react-router-dom";
import { Navbar } from "./Navbar";
import { useAuth } from "@/lib/auth-context";
import { Loader2 } from "lucide-react";

export function DashboardLayout() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-16">
                <Outlet />
            </main>
        </div>
    );
}
