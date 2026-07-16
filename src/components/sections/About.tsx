import SlideIn from '@/components/ui/SlideIn';

function DecorativeBlocks() {
  return (
    <div className="relative w-full aspect-square max-w-[400px] mx-auto" aria-hidden="true">
      {/* Large teal block */}
      <div
        className="absolute top-[10%] left-[10%] w-[55%] h-[55%]"
        style={{ backgroundColor: 'var(--accent-secondary)', opacity: 0.12 }}
      />
      {/* Orange accent block */}
      <div
        className="absolute top-[35%] left-[35%] w-[40%] h-[40%]"
        style={{ backgroundColor: 'var(--accent)', opacity: 0.15 }}
      />
      {/* Small navy block */}
      <div
        className="absolute bottom-[15%] right-[10%] w-[25%] h-[25%]"
        style={{ backgroundColor: 'var(--foreground)', opacity: 0.06 }}
      />
      {/* Border-only block */}
      <div
        className="absolute top-[5%] right-[15%] w-[30%] h-[30%] border-2"
        style={{ borderColor: 'var(--border)' }}
      />
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32"
      style={{ backgroundColor: 'var(--background-alt)' }}
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <SlideIn direction="left">
            <div>
              <div className="w-10 h-[3px] bg-[var(--accent)] mb-4" />
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight mb-8">
                About the studio
              </h2>
              <div className="space-y-5 text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-[0.9375rem] sm:text-base leading-relaxed">
                <p>
                  We are a small production studio that works across four disciplines:
                  web development, video and photo production, IoT and embedded hardware,
                  and social media management.
                </p>
                <p>
                  Most studios specialize in one thing. We chose to cover the full signal
                  chain — from building the product to shooting the content to wiring the
                  hardware to broadcasting it online.
                </p>
                <p>
                  Every project gets a lead who owns it end to end. No handoffs between
                  departments, no lost context. We are based in [your city] and work with
                  clients remotely.
                </p>
              </div>
            </div>
          </SlideIn>

          {/* Decorative element */}
          <SlideIn direction="right" delay={150}>
            <DecorativeBlocks />
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
