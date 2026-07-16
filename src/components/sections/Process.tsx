import SlideIn from '@/components/ui/SlideIn';

interface Step {
  number: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We start with your goals, audience, and constraints. No generic questionnaires — a focused conversation about what success looks like for this specific project.',
  },
  {
    number: '02',
    title: 'Build',
    description:
      'Design and development happen in short cycles with regular check-ins. You see working prototypes early, not a big reveal at the end.',
  },
  {
    number: '03',
    title: 'Launch & Support',
    description:
      'We handle deployment, testing, and handoff. After launch, we monitor performance and fix issues — you are not left on your own.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 sm:py-32 bg-[var(--background)]">
      <div className="section-container">
        {/* Section heading */}
        <SlideIn direction="left" className="mb-16 sm:mb-20">
          <div className="w-10 h-[3px] bg-[var(--accent)] mb-4" />
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight">
            How we work
          </h2>
        </SlideIn>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-0">
          {steps.map((step, i) => (
            <SlideIn key={step.number} direction="up" delay={i * 150}>
              <div className="relative flex lg:flex-col gap-6 lg:gap-0 pb-12 lg:pb-0 lg:pr-12 last:pb-0 last:lg:pr-0">
                {/* Number + connector line */}
                <div className="flex flex-col items-center lg:flex-row lg:items-center lg:mb-8">
                  {/* Number circle */}
                  <span className="flex items-center justify-center w-12 h-12 text-[var(--accent)] font-[family-name:var(--font-sora)] font-bold text-lg border-2 border-[var(--accent)] shrink-0">
                    {step.number}
                  </span>

                  {/* Horizontal connector (desktop — between steps) */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block flex-1 h-[1.5px] bg-[var(--border)] mx-0 ml-4" />
                  )}

                  {/* Vertical connector (mobile — between steps) */}
                  {i < steps.length - 1 && (
                    <div className="lg:hidden w-[1.5px] h-full bg-[var(--border)] my-2 flex-1" />
                  )}
                </div>

                {/* Content */}
                <div className="lg:mt-0">
                  <h3 className="text-xl font-[family-name:var(--font-sora)] font-bold text-[var(--foreground)] tracking-tight mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-[0.9375rem] leading-relaxed max-w-[360px]">
                    {step.description}
                  </p>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
}
