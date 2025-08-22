
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuth, signInWithRedirect, GoogleAuthProvider } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

// SVG for Google Icon
const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25C22.56 11.45 22.48 10.65 22.34 9.87H12.24V14.48H18.06C17.72 16.03 16.85 17.34 15.54 18.22V21.09H19.5C21.56 19.06 22.56 16.03 22.56 12.25Z" fill="#4285F4"/>
        <path d="M12.24 23C15.14 23 17.58 22.05 19.5 20.53L15.54 17.66C14.59 18.33 13.51 18.73 12.24 18.73C9.7 18.73 7.55 17.06 6.75 14.81H2.69V17.77C4.62 20.9 8.12 23 12.24 23Z" fill="#34A853"/>
        <path d="M6.75 14.81C6.55 14.21 6.45 13.58 6.45 12.93C6.45 12.28 6.55 11.65 6.75 11.05V8.09H2.69C1.72 9.94 1.22 12.21 1.22 14.5C1.22 16.79 1.72 19.06 2.69 20.91L6.75 18.04V14.81Z" fill="#FBBC05"/>
        <path d="M12.24 5.27C13.61 5.27 14.84 5.75 15.82 6.66L19.57 3.03C17.58 1.15 15.14 0 12.24 0C8.12 0 4.62 2.1 2.69 5.23L6.75 8.09C7.55 5.84 9.7 4.17 12.24 4.17V5.27Z" fill="#EA4335"/>
    </svg>
);


export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const auth = getAuth(app);
  const { toast } = useToast();

  // The router is not used anymore in this flow, but keeping it in case of future needs.
  // const router = useRouter(); 

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      // Use signInWithRedirect instead of signInWithPopup
      await signInWithRedirect(auth, provider);
      // After redirecting to Google, the user will be sent back to this page.
      // Firebase automatically handles the credential retrieval on page load.
      // The useAuth hook will then detect the user and redirect to /admin.
    } catch (error) {
      console.error('Login failed:', error);
      toast({
        title: 'Login Failed',
        description: 'Could not start the sign-in process. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle>Admin Access</CardTitle>
          <CardDescription>Sign in to manage your portfolio.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGoogleSignIn} className="w-full" disabled={isLoading}>
            {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <GoogleIcon />
            )}
            {isLoading ? 'Redirecting...' : 'Sign In with Google'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
