import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | DevAgency',
  description: 'Learn about the mission, team, and values at DevAgency.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">About DevAgency</h1>
        <p className="text-xl text-muted-foreground mb-8">
          We are a passionate team of developers and designers dedicated to building exceptional digital experiences. Our mission is to help businesses thrive by providing them with innovative, high-quality technology solutions.
        </p>

        <h2 className="text-3xl font-bold tracking-tighter mt-12 mb-4">Our Mission</h2>
        <p className="text-muted-foreground mb-8">
          To empower our clients by turning their ideas into robust, scalable, and user-friendly web and mobile applications. We believe in the power of technology to solve problems and create opportunities for growth.
        </p>

        <h2 className="text-3xl font-bold tracking-tighter mt-12 mb-4">Our Team</h2>
        <p className="text-muted-foreground mb-8">
          Our team is composed of industry veterans and bright, young talent. We foster a culture of collaboration, continuous learning, and a relentless pursuit of excellence. (Placeholder for leadership bios and team photos).
        </p>

        <h2 className="text-3xl font-bold tracking-tighter mt-12 mb-4">Our Values</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>
            <span className="font-semibold text-foreground">Client Success:</span> We succeed when our clients succeed.
          </li>
          <li>
            <span className="font-semibold text-foreground">Integrity:</span> We believe in transparency and honesty in all our dealings.
          </li>
          <li>
            <span className="font-semibold text-foreground">Innovation:</span> We constantly explore new technologies and approaches to deliver cutting-edge solutions.
          </li>
          <li>
            <span className="font-semibold text-foreground">Quality Craftsmanship:</span> We take pride in writing clean, efficient, and maintainable code.
          </li>
        </ul>
      </div>
    </div>
  );
}
