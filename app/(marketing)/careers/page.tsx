import Link from 'next/link';
import { mockJobs } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Briefcase } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers at DevAgency',
  description: 'Join our team of talented developers and designers. Explore open positions at DevAgency.',
};

export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Join Our Team</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
          We're always looking for talented individuals who are passionate about building the future of the web. Explore our open positions below.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="space-y-6">
          {mockJobs.map((job) => (
            <Link key={job.slug} href={`/careers/${job.slug}`} className="block">
              <Card className="hover:border-primary transition-all">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="mb-1">{job.title}</CardTitle>
                      <CardDescription className="flex items-center gap-4">
                        <span className="flex items-center gap-2"><Briefcase className="w-4 h-4" /> {job.team}</span>
                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {job.location}</span>
                      </CardDescription>
                    </div>
                    <Badge variant={job.type === 'Full-time' ? 'default' : 'secondary'}>{job.type}</Badge>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
