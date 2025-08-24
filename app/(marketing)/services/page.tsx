"use client";

import type { Metadata } from 'next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { mockServices } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Our Services | DevAgency',
  description: 'Explore the wide range of web development, app development, and CMS integration services offered by DevAgency.',
};

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Our Services</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
          We offer a comprehensive suite of services to bring your digital vision to life. From web and mobile development to ongoing maintenance, we've got you covered.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockServices.map((service) => (
          <motion.div
            key={service.slug}
            whileHover={{ scale: 1.05, y: -5, rotateX: 10, rotateY: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Card className="flex flex-col h-full">
              <CardHeader className="flex-1">
                <CardTitle className="mb-2">{service.title}</CardTitle>
                <CardDescription>{service.shortDescription}</CardDescription>
              </CardHeader>
              <div className="p-6 pt-0">
                <Button asChild variant="secondary" className="w-full">
                  <Link href={`/services/${service.slug}`}>Learn More</Link>
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
