import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Loader2, User as UserIcon } from "lucide-react";

export default function Dashboard() {
    const { user } = useAuth();
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkProfileAndGetToken() {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) return;

            const { data: profile } = await (supabase as any)
                .from('profiles')
                .select('*')
                .eq('id', session.user?.id)
                .single();

            const emailPrefix = session.user?.email?.split('@')[0].toLowerCase();
            const currentFullName = profile?.full_name?.trim().toLowerCase();
            const isPlaceholder = currentFullName === emailPrefix || !currentFullName;

            if (profile && profile.full_name && !isPlaceholder) {
                setToken(session.access_token);
                setLoading(false);
            } else {
                window.location.href = "/user-info";
            }
        }
        checkProfileAndGetToken();
    }, []);

    if (loading) {
        return (
            <div className="flex h-[calc(100-4rem)] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    // Passing the token to streamlit via query param for auto-login
    const streamlitUrl = `http://localhost:8501/?token=${token}`;

    return (
        <div className="w-full h-[calc(100vh-4rem)] overflow-hidden relative">
            {/* Profile Button in Top Right */}
            {user && (
                <div className="absolute top-4 right-4 z-10">
                    <Button variant="outline" size="icon" className="w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-sm hover:shadow-md transition-all border-orange-200 hover:border-orange-500" asChild>
                        <Link to="/profile" title="Go to Profile">
                            <UserIcon className="w-5 h-5 text-orange-600" />
                        </Link>
                    </Button>
                </div>
            )}

            <iframe
                src={streamlitUrl}
                className="w-full h-full border-none"
                title="Crowd Monitoring Dashboard"
                allow="camera"
            />
        </div>
    );
}
