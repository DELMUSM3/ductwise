import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-16">
      <h1 className="text-[32px]">Page not found</h1>
      <p className="mt-2 text-2xl text-ink2">That page is not here.</p>
      <ButtonLink href="/" className="mt-6">Back to the wall</ButtonLink>
    </section>
  );
}
