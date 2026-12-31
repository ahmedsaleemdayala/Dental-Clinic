import type { ReactNode } from "react";
import { Container } from "./Container";

interface PageHeaderProps {
  title: string;
  intro: string;
  children?: ReactNode;
}

export function PageHeader({ title, intro, children }: PageHeaderProps) {
  return (
    <div className="bg-mist py-12 sm:py-16">
      <Container>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>
        {children}
      </Container>
    </div>
  );
}
