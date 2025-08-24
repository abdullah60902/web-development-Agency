import { notFound } from 'next/navigation';
import { mockCaseStudies } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = mockCaseStudies.find(s => s.slug === params.slug);

  if (!study) {
    return {
      title: 'Case Study Not Found',
      description: 'The requested case study could not be found.',
    }
  }

  return {
    title: `${study.title} | DevAgency Portfolio`,
    description: study.summary,
  }
}

// This function can be used by Next.js to generate static pages at build time
export async function generateStaticParams() {
  return mockCaseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export default function CaseStudyDetailPage({ params }: { params: { slug: string } }) {
  const study = mockCaseStudies.find((s) => s.slug === params.slug);

  if (!study) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <p className="text-primary font-semibold mb-2">{study.client} / {study.industry}</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">{study.title}</h1>
          <div className="flex flex-wrap gap-2">
            {study.stack.map(tech => (
              <Badge key={tech} variant="secondary">{tech}</Badge>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_300px] gap-12">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">The Challenge</h2>
            <p className="text-muted-foreground mb-8">{study.problem}</p>

            <h2 className="text-2xl font-bold tracking-tight mb-4">The Solution</h2>
            <p className="text-muted-foreground mb-8">{study.solution}</p>

            <h2 className="text-2xl font-bold tracking-tight mb-4">The Results</h2>
            <p className="text-muted-foreground">{study.results}</p>
          </div>

          <div className="border rounded-lg p-6 h-fit">
            <h3 className="text-lg font-semibold mb-4">Key Metrics</h3>
            <ul className="space-y-3">
              {study.metrics.map(metric => (
                <li key={metric.label} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <div>
                    <span className="font-semibold">{metric.value}</span>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Placeholder for image gallery */}
        <div className="my-12">
            <h2 className="text-2xl font-bold tracking-tight text-center mb-8">Gallery</h2>
            <div className="bg-muted h-96 rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">[Project screenshots and gallery will be here]</p>
            </div>
        </div>

      </div>
    </div>
  );
}
