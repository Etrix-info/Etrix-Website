'use client';

import SlideIn from '@/components/ui/SlideIn';
import Image from 'next/image';

interface Service {
  number: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
}

const services: Service[] = [
  {
    number: '01',
    title: 'Web Development',
    description:
      'We design and build high-performance websites and web applications using modern frameworks like React, Next.js, and Node.js. From sleek landing pages and e-commerce stores to complex SaaS dashboards and admin portals — every project is mobile-first, SEO-optimized, and built for speed. Our development process includes UI/UX design, responsive layouts, API integrations, and seamless deployment.',
    image: '/images/services/web-development.png',
    highlights: ['React & Next.js', 'E-Commerce', 'Custom Dashboards', 'SEO Optimization'],
  },
  {
    number: '02',
    title: 'Video Editing',
    description:
      'Professional video editing and post-production services that transform raw footage into polished, cinematic content. We handle color grading, motion graphics, sound design, transitions, and visual effects. Whether it\'s a brand story, product launch video, YouTube content, or social media reels — we deliver broadcast-quality output that captivates your audience and drives engagement.',
    image: '/images/services/video-editing.png',
    highlights: ['Color Grading', 'Motion Graphics', 'Sound Design', 'YouTube & Reels'],
  },
  {
    number: '03',
    title: 'Photo Editing',
    description:
      'Transform your images with professional retouching, color correction, background removal, and creative compositing. We work with product photography, portraits, real estate imagery, and brand assets to deliver pixel-perfect results. Every edit is tailored to your brand guidelines — from catalog-ready product shots to scroll-stopping social media visuals.',
    image: '/images/services/photo-editing.png',
    highlights: ['Retouching', 'Background Removal', 'Product Photography', 'Brand Assets'],
  },
  {
    number: '04',
    title: 'Automation Tools',
    description:
      'Streamline your business operations with custom automation workflows and tools. We build intelligent bots, data pipelines, CRM automations, email sequences, and API integrations that eliminate repetitive tasks. Using platforms like Zapier, Make, n8n, and custom Python scripts — we connect your tools, reduce manual work by up to 80%, and let your team focus on what matters.',
    image: '/images/services/automation-tools.png',
    highlights: ['Workflow Automation', 'API Integration', 'Custom Bots', 'Data Pipelines'],
  },
  {
    number: '05',
    title: 'Social Media Management',
    description:
      'End-to-end social media strategy and management across Instagram, Facebook, LinkedIn, YouTube, and TikTok. We create content calendars, design engaging posts, write compelling captions, schedule publishing, and analyze performance metrics. Our data-driven approach helps you grow your audience organically, boost engagement, and build a consistent brand presence online.',
    image: '/images/services/social-media.png',
    highlights: ['Content Strategy', 'Post Design', 'Analytics', 'Community Growth'],
  },
];

function ArrowIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-300 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        d="M4 10H16M16 10L11 5M16 10L11 15"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-[var(--background)]">
      <div className="section-container">
        {/* Section heading */}
        <SlideIn direction="left" className="mb-16 sm:mb-20">
          <div className="w-10 h-[3px] bg-[var(--accent)] mb-4" />
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight">
            What we do
          </h2>
          <p className="mt-4 text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-base sm:text-lg max-w-2xl leading-relaxed">
            We deliver end-to-end digital solutions — from building your online presence to automating your workflows and growing your brand across every platform.
          </p>
        </SlideIn>

        {/* Service cards */}
        <div className="flex flex-col gap-12 lg:gap-16">
          {services.map((service, i) => (
            <SlideIn key={service.number} direction="up" delay={i * 120}>
              <div className={`group flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-14 items-center py-10 sm:py-12 border-b border-[var(--border)] hover:border-[var(--accent)] transition-all duration-500`}>
                {/* Image */}
                <div className="lg:w-[45%] w-full overflow-hidden rounded-2xl relative">
                  <div className="aspect-[16/10] relative overflow-hidden rounded-2xl">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 45vw"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  {/* Number badge */}
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-[var(--accent)] flex items-center justify-center text-white font-[family-name:var(--font-sora)] font-bold text-lg shadow-lg">
                    {service.number}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-[55%] w-full flex flex-col gap-5">
                  <div className="flex items-center gap-4">
                    <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-[family-name:var(--font-sora)] font-bold text-[var(--foreground)] tracking-tight">
                      {service.title}
                    </h3>
                    <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowIcon />
                    </div>
                  </div>

                  <p className="text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-[0.9375rem] sm:text-base leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlight tags */}
                  <div className="flex flex-wrap gap-2.5 mt-1">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 text-xs sm:text-sm font-[family-name:var(--font-jakarta)] font-medium rounded-full border border-[var(--accent)]/30 text-[var(--accent)] bg-[var(--accent)]/5 transition-all duration-300 group-hover:bg-[var(--accent)]/10 group-hover:border-[var(--accent)]/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
}
