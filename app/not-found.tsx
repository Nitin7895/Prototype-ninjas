import { de } from "@/content/de";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-20 text-center md:py-28">
      <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">{de.notFound.title}</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{de.notFound.text}</p>
      <div className="mt-8">
        <Button href="/">{de.notFound.button}</Button>
      </div>
    </Container>
  );
}
