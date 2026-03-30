import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth-context";

const UserInfo = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [purpose, setPurpose] = useState("personal");

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }

        const fetchExistingProfile = async () => {
            const { data, error } = await (supabase as any)
                .from("profiles")
                .select("full_name")
                .eq("id", user.id)
                .single();

            if (data?.full_name) {
                const parts = data.full_name.split(" ");
                if (parts.length >= 2) {
                    setFirstName(parts[0]);
                    setLastName(parts.slice(1).join(" "));
                } else {
                    setFirstName(data.full_name);
                }
            }
        };

        fetchExistingProfile();
    }, [user, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setLoading(true);
        try {
            const { error } = await (supabase as any)
                .from("profiles")
                .upsert({
                    id: user.id,
                    full_name: `${firstName} ${lastName}`.trim(),
                    purpose: purpose,
                });

            if (error) throw error;

            toast({
                title: "Profile Updated",
                description: "Your information has been saved successfully.",
            });

            // Redirect to dashboard with token
            const { data: { session } } = await supabase.auth.getSession();
            const token = session?.access_token;
            window.location.href = `http://localhost:8501/?token=${token}`;

        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message,
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen flex items-center justify-center bg-orange-50/30 p-4">
            <Card className="w-full max-w-md border-orange-100 shadow-xl bg-white/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-2xl text-center text-orange-950 font-bold">Complete Your Profile</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="space-y-2">
                            <Label className="text-orange-900/70">Email</Label>
                            <Input value={user.email} disabled className="bg-orange-50/50 border-orange-100 text-orange-900/50" />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-orange-900/70">Login Time</Label>
                            <Input
                                value={new Date().toLocaleString()}
                                disabled
                                className="bg-orange-50/50 border-orange-100 text-orange-900/50"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="firstName">First Name</Label>
                                <Input
                                    id="firstName"
                                    placeholder="John"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input
                                    id="lastName"
                                    placeholder="Doe"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Purpose</Label>
                            <RadioGroup value={purpose} onValueChange={setPurpose} className="flex gap-4">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="personal" id="personal" />
                                    <Label htmlFor="personal">Personal</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="organizational" id="organizational" />
                                    <Label htmlFor="organizational">Organizational</Label>
                                </div>
                            </RadioGroup>
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? "Saving..." : "Continue to Dashboard"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default UserInfo;
