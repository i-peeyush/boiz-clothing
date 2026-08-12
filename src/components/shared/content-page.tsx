interface ContentPageProps {
  title: string;
  children: React.ReactNode;
}

export function ContentPage({ title, children }: ContentPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-black uppercase tracking-tight">
        {title}
      </h1>
      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_p]:leading-relaxed [&_p]:text-muted-foreground">
        {children}
      </div>
    </div>
  );
}
