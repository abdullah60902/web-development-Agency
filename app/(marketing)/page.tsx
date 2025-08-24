"use client";

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Rocket, Code, Smartphone } from 'lucide-react';

const Scene3D = dynamic(() => import('@/components/Scene3D'), {
  ssr: false,
  loading: () => <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center"><p>Loading 3D Scene...</p></div>
});

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <motion.section
        className="w-full py-20 md:py-32 lg:py-40 bg-background"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
      >
        <div className="container mx-auto text-center px-4 md:px-6">
          <motion.h1
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
          >
            Stunning Web & Mobile Apps that Drive Results
          </motion.h1>
          <motion.p
            className="max-w-[700px] mx-auto text-muted-foreground md:text-xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
          >
            We are DevAgency, a team of expert designers and developers building beautiful, high-performance websites and applications.
          </motion.p>
          <motion.div
            className="flex justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.4 } }}
          >
            <Button asChild size="lg">
              <Link href="/contact">Get a Quote</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/careers">Hire Us</Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="w-full py-12 md:py-24 lg:py-32 bg-muted"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl mb-4">Interactive Showcase</h2>
          <Scene3D />
        </div>
      </motion.section>

      <motion.section
        id="services"
        className="w-full py-12 md:py-24 lg:py-32"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-5xl mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Rocket className="w-8 h-8 mb-4 text-primary" />, title: 'Web Development', desc: 'Blazing-fast, SEO-optimized websites tailored to your brand.' },
              { icon: <Smartphone className="w-8 h-8 mb-4 text-primary" />, title: 'Mobile App Development', desc: 'Engaging iOS and Android apps that your users will love.' },
              { icon: <Code className="w-8 h-8 mb-4 text-primary" />, title: 'Custom CMS & Integrations', desc: 'Powerful, easy-to-use content management systems.' },
            ].map((service, i) => (
              <motion.div
                key={service.title}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
              >
                <Card className="h-full">
                  <CardHeader>
                    {service.icon}
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        id="case-studies"
        className="w-full py-12 md:py-24 lg:py-32 bg-muted"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-5xl mb-12">Featured Case Studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card><CardHeader><CardTitle>Project A</CardTitle></CardHeader><CardContent><p>A brief description of the amazing results we delivered for Client A.</p></CardContent></Card>
            <Card><CardHeader><CardTitle>Project B</CardTitle></CardHeader><CardContent><p>A brief description of the amazing results we delivered for Client B.</p></CardContent></Card>
            <Card><CardHeader><CardTitle>Project C</CardTitle></CardHeader><CardContent><p>A brief description of the amazing results we delivered for Client C.</p></CardContent></Card>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
