"use client"; // This page needs to be a client component for stateful filters

import type { Metadata } from 'next';
import { useState } from 'react';
import Link from 'next/link';
import { mockCaseStudies } from '@/lib/mock-data';
import { CaseStudy } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: 'Our Work | DevAgency Portfolio',
  description: 'Explore our portfolio of successful web and mobile app development projects.',
};

export default function PortfolioPage() {
  const [filter, setFilter] = useState<{ type: 'industry' | 'tech' | 'all', value: string }>({ type: 'all', value: 'all' });

  const allIndustries = [...new Set(mockCaseStudies.map(cs => cs.industry))];
  const allTechs = [...new Set(mockCaseStudies.flatMap(cs => cs.stack))];

  const filteredStudies = mockCaseStudies.filter(study => {
    if (filter.type === 'all') return true;
    if (filter.type === 'industry') return study.industry === filter.value;
    if (filter.type === 'tech') return study.stack.includes(filter.value);
    return true;
  });

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Our Work</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
          We take pride in the solutions we build. Explore our portfolio to see how we've helped businesses like yours succeed.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        <Button variant={filter.type === 'all' ? 'default' : 'secondary'} onClick={() => setFilter({ type: 'all', value: 'all' })}>All</Button>
        <span className="text-muted-foreground mx-2 self-center">|</span>
        <span className="font-bold self-center mr-2">By Industry:</span>
        {allIndustries.map(industry => (
          <Button key={industry} variant={filter.value === industry ? 'default' : 'secondary'} onClick={() => setFilter({ type: 'industry', value: industry })}>{industry}</Button>
        ))}
        <span className="text-muted-foreground mx-2 self-center">|</span>
        <span className="font-bold self-center mr-2">By Tech:</span>
        {allTechs.map(tech => (
          <Button key={tech} variant={filter.value === tech ? 'default' : 'secondary'} onClick={() => setFilter({ type: 'tech', value: tech })}>{tech}</Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredStudies.map((study) => (
          <Link key={study.slug} href={`/portfolio/${study.slug}`}>
            <Card className="h-full flex flex-col hover:border-primary transition-all">
              <CardHeader>
                <CardTitle>{study.title}</CardTitle>
                <CardDescription>{study.client} - {study.industry}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">{study.summary}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {study.stack.map(tech => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
