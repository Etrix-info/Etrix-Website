'use client';

import { useEffect, useState } from 'react';

function Waveform() {
  return (
    <svg
      viewBox="0 0 500 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="waveform-svg w-full h-full cursor-pointer"
      aria-hidden="true"
    >
      {/* Orange wave */}
      <path
        d="M0,200 C50,120 100,280 150,200 C200,120 250,280 300,200 C350,120 400,280 450,200 C475,160 500,200 500,200"
        stroke="var(--accent)"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        className="waveform-path waveform-path-animated-1 wave-accent"
        style={{ animationDelay: '0.3s' }}
      />
      {/* Teal wave */}
      <path
        d="M0,210 C60,140 110,290 170,210 C230,130 270,290 330,210 C390,130 420,290 470,210 C490,170 500,210 500,210"
        stroke="var(--accent-secondary)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        className="waveform-path waveform-path-animated-2 wave-secondary"
        style={{ animationDelay: '0.7s' }}
        opacity="0.75"
      />
      {/* Faint orange second harmonic */}
      <path
        d="M0,200 C30,170 60,230 90,200 C120,170 150,230 180,200 C210,170 240,230 270,200 C300,170 330,230 360,200 C390,170 420,230 450,200 C475,185 500,200 500,200"
        stroke="var(--accent)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        className="waveform-path waveform-path-animated-3 wave-accent"
        style={{ animationDelay: '1.1s' }}
        opacity="0.3"
      />
    </svg>
  );
}

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-[72px] bg-[var(--background)]"
    >
      <div className="section-container w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text content — left 58% */}
          <div className="flex-[0_0_100%] lg:flex-[0_0_58%] w-full">
            <h1
              className={`text-[2.25rem] sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.75rem] leading-[1.1] tracking-tight mb-6 ${
                loaded ? 'animate-slide-left' : 'pre-animate'
              }`}
            >
              We design, develop, and deliver digital experiences.
            </h1>
            <p
              className={`text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-base sm:text-lg leading-relaxed max-w-[540px] mb-8 ${
                loaded ? 'animate-slide-left delay-100' : 'pre-animate'
              }`}
            >
              Full-service production studio for web platforms, creative content,
              connected hardware, and digital strategy.
            </p>
            <div
              className={`flex flex-wrap gap-4 ${
                loaded ? 'animate-slide-up delay-200' : 'pre-animate'
              }`}
            >
              <a href="#contact" className="btn-primary">
                Start a project
              </a>
              <a href="#work" className="btn-secondary">
                View our work
              </a>
            </div>
          </div>

          {/* Waveform — right 42% */}
          <div className={`flex-[0_0_100%] lg:flex-[0_0_42%] w-full max-w-[480px] lg:max-w-none aspect-[5/4] ${
            loaded ? 'animate-slide-right delay-100' : 'pre-animate'
          }`}>
            <Waveform />
          </div>
        </div>
      </div>
    </section>
  );
}
