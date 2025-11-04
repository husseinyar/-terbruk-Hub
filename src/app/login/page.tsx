import LoginForm from '@/components/auth/login-form';

export default function LoginPage() {
  return (
    <div className="container relative flex h-[calc(100vh-4rem)] flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight font-headline">
            Welcome Back
          </h1>
          <p className="text-sm text-muted-foreground">
            Select a profile to simulate logging in.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
