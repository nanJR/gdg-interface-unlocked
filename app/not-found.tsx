import { ButtonLink, Braces } from "@/components/ui";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-5xl font-extrabold"><Braces left="red">404</Braces></h1>
      <p className="mt-3 text-lg text-muted">That page wandered off. Let&apos;s get you back.</p>
      <ButtonLink href="/" className="mt-6">Go home</ButtonLink>
    </div>
  );
}
