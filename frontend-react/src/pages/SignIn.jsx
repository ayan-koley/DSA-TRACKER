import { SignIn } from '@clerk/clerk-react';

export default function SignInPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background">
      <SignIn
        appearance={{
          elements: {
            rootBox: 'mx-auto',
            card: 'border border-border-default shadow-lg',
          },
        }}
        routing="path"
        path="/sign-in"
        fallbackRedirectUrl='/dashboard'
        signUpUrl='/sign-up'
      />
    </main>
  );
}
