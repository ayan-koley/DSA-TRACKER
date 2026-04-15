import { SignUp } from '@clerk/clerk-react';

export default function SignUpPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background">
      <SignUp
        appearance={{
          elements: {
            rootBox: 'mx-auto',
            card: ' border border-border-default shadow-lg',
          },
        }}
        routing="path"
        path="/sign-up"
        fallbackRedirectUrl="/dashboard"
        signInUrl='/sign-in'
      />
    </main>
  );
}
