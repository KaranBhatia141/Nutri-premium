import { SignIn } from '@clerk/nextjs'    

export default function SignInPage({
  searchParams,
}: {
  searchParams: { error?: string }
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6">
      <div className="text-center">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
          <span className="text-primary-foreground font-bold text-xl">N</span>
        </div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Nutri Admin
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Sign in to access your admin panel
        </p>
      </div>

      {searchParams.error === 'unauthorized' && (
        <div className="px-4 py-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive max-w-sm text-center">
          You don't have admin access. Contact the site owner.
        </div>
      )}

      <SignIn
        appearance={{
          elements: {
            rootBox: 'w-full max-w-sm',
            card: 'shadow-none border border-border rounded-xl',
            headerTitle: 'hidden',
            headerSubtitle: 'hidden',
          },
        }}
      />
    </div>
  )
} 