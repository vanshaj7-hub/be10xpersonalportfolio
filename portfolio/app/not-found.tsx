import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-navy">404</h1>
      <p className="mt-4 text-lg text-foreground">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <div className="mt-8">
        <Button href="/">Back to Home</Button>
      </div>
      <Link
        href="/projects"
        className="mt-4 text-sm font-semibold text-teal hover:underline"
      >
        View Projects
      </Link>
    </div>
  );
}
