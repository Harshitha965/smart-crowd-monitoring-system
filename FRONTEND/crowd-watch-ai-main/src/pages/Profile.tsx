import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, FileText, User as UserIcon, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

import { useAuth } from "@/lib/auth-context";

const Profile = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState<{ full_name?: string; purpose?: string; created_at?: string } | null>(null);
    const [history, setHistory] = useState<any[]>([]);
    const { toast } = useToast();

    useEffect(() => {
        const fetchProfileData = async () => {
            if (!user) return;

            try {
                // Fetch Profile
                const { data: profileData, error: profileError } = await (supabase as any)
                    .from("profiles")
                    .select("full_name, purpose, created_at")
                    .eq("id", user.id)
                    .single();

                if (!profileError) {
                    setProfile(profileData);
                }

                // Fetch History from the new 'uploads' table
                const { data: historyData, error: historyError } = await (supabase as any)
                    .from("uploads")
                    .select("*")
                    .eq("user_id", user.id)
                    .order("uploaded_at", { ascending: false });

                if (historyError) {
                    console.error("History Fetch Error:", historyError);
                } else {
                    setHistory(historyData || []);
                }

            } catch (error: any) {
                toast({
                    title: "Error",
                    description: error.message || "Failed to load profile",
                    variant: "destructive",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchProfileData();
    }, [user, toast]);

    if (loading) {
        return (
            <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!user) return null; // Should be handled by layout redirect

    return (
        <div className="container mx-auto p-6 max-w-5xl">
            <div className="mb-10">
                <h1 className="text-3xl font-bold tracking-tight text-orange-950">Profile Settings</h1>
                <p className="text-orange-900/60 mt-2">View your profile information and account details</p>
            </div>

            <div className="grid gap-8">
                {/* Profile Information Card */}
                <Card className="border-orange-100 shadow-sm overflow-hidden bg-white/50 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6 bg-orange-50/50 border-b border-orange-100">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100/50 rounded-lg">
                                <UserIcon className="w-5 h-5 text-orange-600" />
                            </div>
                            <CardTitle className="text-xl font-semibold text-orange-950">Profile Information</CardTitle>
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.location.href = '/user-info'}
                            className="text-xs font-semibold"
                        >
                            Edit Profile
                        </Button>
                    </CardHeader>
                    <CardContent className="p-8 bg-white">
                        {/* Avatar Section */}
                        <div className="flex flex-col items-center mb-12">
                            <div className="relative group">
                                <div className="w-28 h-28 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 text-4xl border-4 border-white shadow-md">
                                    <UserIcon className="w-12 h-12" />
                                </div>
                            </div>
                            <p className="text-xs text-orange-900/40 mt-4 font-medium tracking-wide uppercase">Profile Picture</p>
                        </div>

                        {/* Info Fields Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-orange-900/50 uppercase tracking-wider">Full Name</label>
                                <div className="p-4 bg-orange-50/30 rounded-xl border border-orange-100/50 text-[15px] font-medium text-orange-950">
                                    {profile?.full_name || "Not provided"}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-orange-900/50 uppercase tracking-wider">Email Address</label>
                                <div className="p-4 bg-orange-50/30 rounded-xl border border-orange-100/50 text-[15px] font-medium text-orange-950">
                                    {user.email}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-orange-900/50 uppercase tracking-wider">Session Logged Time</label>
                                <div className="p-4 bg-orange-50/30 rounded-xl border border-orange-100/50 text-[15px] font-medium text-orange-950">
                                    {profile?.created_at ? new Date(profile.created_at).toLocaleString() : new Date(user.created_at).toLocaleString()}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-orange-900/50 uppercase tracking-wider">Purpose</label>
                                <div className="p-4 bg-orange-50/30 rounded-xl border border-orange-100/50 text-[15px] font-medium text-orange-950 capitalize">
                                    {profile?.purpose || "Not provided"}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Usage History Card */}
                <Card className="border-orange-100 shadow-sm overflow-hidden bg-white/50 backdrop-blur-sm">
                    <CardHeader className="p-6 bg-orange-50/50 border-b border-orange-100">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100/50 rounded-lg">
                                <Activity className="w-5 h-5 text-orange-600" />
                            </div>
                            <div>
                                <CardTitle className="text-xl font-semibold text-orange-950">Usage History</CardTitle>
                                <CardDescription className="mt-1 text-orange-900/60">Your recent predictions and analyzes</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8">
                        {history.length === 0 ? (
                            <div className="text-center py-16">
                                <div className="bg-orange-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <FileText className="w-10 h-10 text-orange-200" />
                                </div>
                                <h3 className="text-xl font-bold text-orange-950 mb-2">No uploads yet</h3>
                                <p className="text-orange-900/50 max-w-xs mx-auto mb-8">
                                    You haven’t uploaded anything yet. Go to Dashboard to start.
                                </p>
                            </div>
                        ) : (
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {history.map((item) => (
                                    <Card key={item.id} className="overflow-hidden border-orange-50 hover:shadow-md transition-shadow bg-white">
                                        <div className="h-40 bg-orange-50/50 flex items-center justify-center border-b border-orange-100">
                                            <HistoryIcon type={item.file_type} />
                                        </div>
                                        <CardContent className="p-5">
                                            <div className="flex justify-between items-start mb-4">
                                                <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 bg-orange-100 text-orange-700 rounded-full">
                                                    {item.file_type}
                                                </span>
                                                <span className={`text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full ${item.risk_level === 'HIGH' ? 'bg-red-50 text-red-600' :
                                                    item.risk_level === 'MEDIUM' ? 'bg-amber-100 text-amber-700' :
                                                        'bg-emerald-50 text-emerald-700'
                                                    }`}>
                                                    {item.risk_level} Risk
                                                </span>
                                            </div>
                                            <h4 className="font-bold text-orange-950 truncate mb-3" title={item.file_path}>
                                                {item.file_path || "Capture"}
                                            </h4>
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-sm text-orange-900/70">
                                                    <span>People Count</span>
                                                    <span className="font-bold text-orange-950">{item.people_count}</span>
                                                </div>
                                                <div className="flex justify-between text-sm text-orange-900/70">
                                                    <span>Density</span>
                                                    <span className="font-bold text-orange-950">{Math.round(item.density)}%</span>
                                                </div>
                                                <p className="text-[11px] mt-4 pt-3 border-t border-orange-100/50 text-orange-900/30 font-medium italic">
                                                    {new Date(item.uploaded_at).toLocaleString()}
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

const HistoryIcon = ({ type }: { type: string }) => {
    const t = type?.toLowerCase();
    if (t === "video") return <div className="text-5xl">🎥</div>;
    if (t === "webcam" || t === "live") return <div className="text-5xl">📹</div>;
    return <div className="text-5xl">🖼️</div>;
};

export default Profile;
