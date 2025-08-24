import { notFound } from 'next/navigation';
import { mockServices } from '@/lib/mock-data';
import { CheckCircle2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = mockServices.find(s => s.slug === params.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
      description: 'The requested service could not be found.',
    }
  }

  return {
    title: `${service.title} | DevAgency`,
    description: service.shortDescription,
  }
}

// This function can be used by Next.js to generate static pages at build time
export async function generateStaticParams() {
  return mockServices.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = mockServices.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">{service.title}</h1>
          <p className="text-xl text-muted-foreground mb-8">
            {service.shortDescription}
          </p>

          <h2 className="text-3xl font-bold tracking-tighter mt-12 mb-4">Key Features</h2>
          <ul className="space-y-3">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-3xl font-bold tracking-tighter mb-4">Our Process</h2>
          <div className="space-y-4">
            {service.processSteps.map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <p className="text-muted-foreground pt-1">{step}</p>
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-bold tracking-tighter mt-12 mb-4">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {service.faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
