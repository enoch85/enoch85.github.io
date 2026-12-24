import Section from "@/components/Section";
import type { ReactNode } from 'react';

interface UniqueItemProps {
  title: string;
  description: ReactNode;
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textDecorationStyle: 'dotted', textUnderlineOffset: '2px' }}>
      {children}
    </a>
  );
}

function UniqueItem({ title, description }: UniqueItemProps) {
  return (
    <div className="unique-item">
      <h3 className="mb-3 font-semibold text-lg" style={{ color: 'var(--primary)' }}>
        {title}
      </h3>
      <div style={{ color: 'var(--light)', lineHeight: '1.7' }}>
        {description}
      </div>
    </div>
  );
}

export default function Additional() {
  const uniquePoints: UniqueItemProps[] = [
    {
      title: 'Dokumenterad expertis',
      description: (
        <ul className="list-disc pl-5 space-y-1">
          <li>Grundare och maintainer för <TextLink href="https://nextcloud.com/">Nextcloud</TextLink>s officiella VM med global distribution via mitt egna företag</li>
          <li>Talare på <TextLink href="https://owncloud.com/">ownCloud</TextLink> Conference och Nextcloud Conference i Berlin samt <TextLink href="https://foss-north.se/">foss-north</TextLink> i Göteborg</li>
          <li>Nutanix ECA-certifierad (Enterprise Cloud Administration)</li>
        </ul>
      ),
    },
    {
      title: 'Entreprenöriell erfarenhet',
      description: (
        <ul className="list-disc pl-5 space-y-1">
          <li>Grundat och sålt tre företag</li>
          <li>Suttit i flera företagsstyrelser</li>
          <li>Väldigt driven personlighet</li>
          <li>Förstår både tekniska och affärsmässiga aspekter av IT-lösningar</li>
          <li>Erfarenhet av att bygga team och skala verksamhet</li>
        </ul>
      ),
    },
    {
      title: 'Open Source-bidragare',
      description: (
        <ul className="list-disc pl-5 space-y-1">
          <li>Aktiv bidragsgivare till Nextcloud och ownCloud med flera års historia</li>
          <li>Utvecklat automationsskript och auto-deploy appliances som används på tusentals servrar globalt</li>
          <li>Fokus på att göra komplexa system tillgängliga</li>
        </ul>
      ),
    },
    {
      title: 'Teknisk kommunikatör',
      description: (
        <ul className="list-disc pl-5 space-y-1">
          <li>Kombinerar djup teknisk kunskap med stark kommunikativ förmåga från 10+ års erfarenhet inom försäljning och kundrelationer</li>
          <li>Kan översätta tekniska lösningar till affärsnytta</li>
        </ul>
      ),
    },
  ];

  return (
    <Section title="Vad gör mig unik?">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {uniquePoints.map((point, index) => (
          <UniqueItem key={index} {...point} />
        ))}
      </div>
    </Section>
  );
}
