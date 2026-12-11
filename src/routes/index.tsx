import { createFileRoute } from '@tanstack/react-router';
import { app } from '@/content';

export const Route = createFileRoute('/')({ component: Home });

function Home() {
  return (
    <section className="hero">
      <h1>{app.hero.title}</h1>
      <p>{app.hero.body}</p>
    </section>
  );
}
