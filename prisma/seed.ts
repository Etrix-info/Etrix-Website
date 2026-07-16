import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...\n');

  // ─── Create Admin User ──────────────────────────────────────────────────

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@signalworks.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123456';

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { passwordHash },
    create: {
      email: adminEmail,
      passwordHash,
    },
  });

  console.log(`✅ Admin user created: ${admin.email}\n`);

  // ─── Create Demo Projects ────────────────────────────────────────────────

  const projects = [
    {
      title: 'Artisan Roasters E-Commerce Platform',
      category: 'WEB' as const,
      clientName: 'Artisan Roasters Co.',
      summary:
        'Built a full-stack e-commerce platform for a specialty coffee roaster featuring real-time inventory tracking, subscription management for recurring coffee deliveries, and an interactive bean origin map. The platform integrates with Stripe for payments, ShipStation for fulfillment, and includes a custom CMS for the client to manage product listings, brewing guides, and blog content.',
      outcome:
        'Launched to 2,400 customers in the first month. Online revenue increased by 340% compared to their previous Shopify store. Subscription signups exceeded projections by 60%, and average order value rose from $28 to $47.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      isPublished: true,
    },
    {
      title: 'GreenLeaf Brand Launch Video Campaign',
      category: 'EDIT' as const,
      clientName: 'GreenLeaf Botanicals',
      summary:
        'Produced and edited a five-part video campaign for the launch of a premium plant-based skincare line. The project encompassed concept development, storyboarding, on-location shooting at their production facility, and post-production editing including color grading, motion graphics, and sound design. Deliverables included a 90-second hero video, four 30-second product spotlight clips, and 15-second cutdowns optimized for Instagram Reels and TikTok.',
      outcome:
        'The hero video accumulated over 1.2 million organic views across platforms within the first 6 weeks. The campaign drove a 28% increase in website traffic during launch month and contributed to selling out the initial product run within 19 days.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800',
      isPublished: true,
    },
    {
      title: 'SmartNest Home Sensor Network',
      category: 'IOT' as const,
      clientName: 'SmartNest Technologies',
      summary:
        'Designed and deployed a comprehensive IoT sensor network across a 200-unit residential development. The system integrates temperature, humidity, air quality, and occupancy sensors with a centralized dashboard for building management. Custom firmware was developed for ESP32-based sensor nodes communicating via MQTT to an AWS IoT Core backend. Residents access real-time environmental data through a companion mobile app with push notifications for anomalies.',
      outcome:
        'Reduced building HVAC energy consumption by 23% in the first quarter through automated climate optimization. Maintenance response times improved by 65% thanks to predictive alerting. The system now processes over 500,000 sensor readings daily with 99.97% uptime.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800',
      isPublished: true,
    },
    {
      title: 'FreshBite Social Media Growth Campaign',
      category: 'SOCIAL' as const,
      clientName: 'FreshBite Kitchen',
      summary:
        'Executed a 90-day social media growth strategy for a farm-to-table restaurant chain expanding into three new markets. The campaign included content calendar development, daily posting across Instagram, TikTok, and Facebook, community management, influencer partnership coordination with 12 local food bloggers, and paid social advertising. Created over 200 pieces of original content including recipe videos, behind-the-scenes kitchen tours, and farmer spotlight interviews.',
      outcome:
        'Instagram following grew from 8,200 to 34,500 (320% increase). TikTok account reached 2.1 million total views. Paid campaigns achieved a 4.2x ROAS. Post-campaign surveys showed 41% of new location visitors cited social media as their discovery channel.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
      isPublished: true,
    },
    {
      title: 'Meridian Law Firm Website Redesign',
      category: 'WEB' as const,
      clientName: 'Meridian & Associates LLP',
      summary:
        'Redesigned and rebuilt the corporate website for a mid-size law firm with 45 attorneys across four practice areas. The new site features a modern, accessible design (WCAG 2.1 AA compliant), an attorney directory with filterable profiles, a case results showcase, and an integrated blog with SEO-optimized content strategy. Built on Next.js with a headless CMS, the site achieves perfect Lighthouse performance scores and includes a secure client portal for document exchange.',
      outcome:
        'Organic search traffic increased by 185% within 4 months. Contact form submissions rose by 92%. Page load time decreased from 4.8 seconds to under 1.2 seconds. The firm reported a 35% increase in qualified consultation requests attributed to the new website.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      isPublished: true,
    },
    {
      title: 'AquaFlow Industrial Water Monitoring System',
      category: 'IOT' as const,
      clientName: 'AquaFlow Industries',
      summary:
        'Engineered an industrial IoT water quality monitoring system for a municipal water treatment facility serving 120,000 residents. The solution deploys ruggedized sensor arrays at 18 critical points in the treatment pipeline, measuring pH, turbidity, chlorine levels, flow rate, and contaminant presence in real-time. Data streams to a custom analytics platform built on TimescaleDB with automated compliance reporting for EPA regulatory requirements and instant SMS/email alerts for threshold violations.',
      outcome:
        'Eliminated manual water sampling at monitored points, saving 26 labor hours per week. Detected and prevented two potential contamination events within the first 6 months that would have previously gone unnoticed for hours. Regulatory compliance reporting time reduced from 3 days to 15 minutes per report cycle.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800',
      isPublished: true,
    },
  ];

  for (const project of projects) {
    const created = await prisma.project.create({ data: project });
    console.log(`  📁 Created project: ${created.title}`);
  }

  console.log(`\n✅ Created ${projects.length} demo projects`);
  console.log('\n🎉 Seed completed successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
