function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
      <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
        Phase 01 · Foundation Ready
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
        Arshia Mosayebi
      </h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-text-secondary">
        Vite, React, TypeScript, Tailwind CSS v4, ESLint, Prettier, and the base design token system
        are configured and ready for the data layer and layout components.
      </p>
      <div className="mt-8 flex flex-wrap gap-2 font-mono text-xs">
        <span className="rounded-md border border-border bg-surface px-2.5 py-1 text-text-secondary">
          React 19 + TS
        </span>
        <span className="rounded-md border border-border bg-surface px-2.5 py-1 text-text-secondary">
          Tailwind CSS v4
        </span>
        <span className="rounded-md border border-border bg-surface px-2.5 py-1 text-text-secondary">
          Inter &amp; JetBrains Mono
        </span>
      </div>
    </main>
  );
}

export default App;
