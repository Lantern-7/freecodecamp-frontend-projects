
import type { ReactNode } from "react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

interface ContentSectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function ContentSection({
  eyebrow,
  title,
  description,
  children,
  action,
  className = "",
  containerClassName = "",
}: ContentSectionProps) {
  return (
    <section className={`py-16 sm:py-20 lg:py-section ${className}`}>
      <Container className={containerClassName}>
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
          />

          {action && (
            <div className="shrink-0">
              {action}
            </div>
          )}
        </div>

        {children}
      </Container>
    </section>
  );
}
