import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/lib/auth-context';
import { Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from "@/integrations/supabase/client";

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { data, error } = await signIn(email, password);

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      toast.success('Successfully logged in!');

      try {
        const { data: profile } = await (supabase as any)
          .from('profiles')
          .select('*')
          .eq('id', data.user?.id)
          .single();

        const emailPrefix = data.user?.email?.split('@')[0].toLowerCase();
        const currentFullName = profile?.full_name?.trim().toLowerCase();
        const isPlaceholder = currentFullName === emailPrefix || !currentFullName;

        if (profile && profile.full_name && !isPlaceholder) {
          // Profile exists and is complete, go to dashboard with token
          const token = data.session?.access_token;
          window.location.href = `http://localhost:8501/?token=${token}`;
        } else {
          // No profile, incomplete profile, or placeholder name, go to user info
          navigate('/user-info');
        }
      } catch (err) {
        // Fallback: If error (e.g. no rows), assumes no profile
        navigate('/user-info');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="absolute inset-0 hero-gradient" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <span className="font-bold text-2xl text-orange-600">CrowdSafe AI</span>
        </Link>

        <div className="glass-card p-8 border-orange-100/50 shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2 text-orange-950">Welcome Back</h1>
            <p className="text-orange-900/60 font-medium">Sign in to access the monitoring dashboard</p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 mb-6 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button type="submit" variant="hero" className="w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary hover:underline font-medium">
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
