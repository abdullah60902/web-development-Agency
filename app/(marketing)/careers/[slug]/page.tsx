import { notFound } from 'next/navigation';
import Link from 'next/link';
import { mockJobs } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = mockJobs.find(j => j.slug === params.slug);

  if (!job) {
    return {
      title: 'Job Not Found',
    }
  }

  return {
    title: `Apply for ${job.title} | DevAgency Careers`,
    description: job.description.substring(0, 150) + '...',
  }
}

// This function can be used by Next.js to generate static pages at build time
export async function generateStaticParams() {
  return mockJobs.map((job) => ({
    slug: job.slug,
  }));
}

export default function JobDetailPage({ params }: { params: { slug: string } }) {
  const job = mockJobs.find((j) => j.slug === params.slug);

  if (!job) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-muted-foreground">{job.team} / {job.location}</p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">{job.title}</h1>
          </div>
          <Badge variant={job.type === 'Full-time' ? 'default' : 'secondary'}>{job.type}</Badge>
        </div>

        <div className="prose prose-stone dark:prose-invert max-w-none mb-12">
          <p>{job.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Requirements</h2>
            <ul className="space-y-2">
              {job.requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Nice to Have</h2>
            <ul className="space-y-2">
              {job.niceToHave.map((req, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
            <Button asChild size="lg">
                <Link href={`/careers/apply/${job.slug}`}>Apply Now</Link>
            </Button>
        </div>

      </div>
    </div>
  );
}
