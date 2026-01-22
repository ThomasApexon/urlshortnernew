import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <main className="w-full max-w-2xl px-4 py-32 text-center">
        <h1 className="text-4xl font-bold mb-6">URL Shortener</h1>
        <p className="text-lg text-gray-600 mb-8">
          Create and manage shortened URLs with ease. Sign in to get started.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="default" size="lg">
            <a href="/sign-in">Sign In</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="/sign-up">Sign Up</a>
          </Button>
        </div>
      </main>
    </div>
  );
}
