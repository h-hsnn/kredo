import { Hero } from "../components/layout/hero";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
      <div className="absolute inset-0 z-0">
          <Hero />
        </div>
      <main className="relative z-10 flex flex-col items-center gap-4 px-4 text-center">
        <div>
          <h1 className="text-5xl font-heading font-medium tracking-tight text-foreground sm:text-9xl">kredo</h1>
          <h3  className="font-light text-muted-foreground max-w-2xl">Money that protects itself.</h3>
        </div>
      </main>
      
    </div>
  );
}
