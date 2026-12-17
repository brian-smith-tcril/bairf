// Throwaway: renders each CertificateCard variant with the two cards of the Figma frame and one long title.
import type { ComponentType } from 'react';
import { CardGrid } from '@openedx/paragon';

import { CertificateCard } from '../CertificateCard';
import type { CertificateCardProps } from '../CertificateCard';
import {
  ContainerCard, SlotsCard, SlotsCloserCard, SlotsUtilitiesCard,
} from './variants';

import '@src/style.scss';

const cards = [
  {
    credentialId: '123456789012345678901234567890',
    displayName: 'Data Engineering Fundamentals',
    providerName: 'MIT OpenCourseWare',
    completedOn: '2026-08-11',
    certificateUrl: '/certificates/1',
    isOverarching: true,
  },
  {
    credentialId: '123456789012345678901234567890',
    displayName: 'Introduction to Data Pipelines',
    providerName: 'MIT OpenCourseWare',
    completedOn: '2026-08-11',
    certificateUrl: '/certificates/2',
    isOverarching: false,
  },
  {
    credentialId: 'b2c3d4e5f60718293a4b5c6d7e8f90a1',
    displayName: 'Introduction to Data Engineering with Python, SQL and Cloud Tools',
    providerName: 'MIT OpenCourseWare',
    completedOn: '2026-07-02',
    certificateUrl: '/certificates/3',
    isOverarching: false,
  },
];

const variants: [string, string, ComponentType<CertificateCardProps>][] = [
  ['pr', 'As in the PR: section with utility classes, not a Card', CertificateCard],
  ['slots', 'Card slots only (Header, Section, stacked Footer), no className anywhere', SlotsCard],
  ['slots-utilities', 'Card slots, plus utility classes only where the design needs them', SlotsUtilitiesCard],
  ['slots-closer', 'The same, plus shadow-none on the bordered card and text-gray-500 on the credential ID', SlotsCloserCard],
  ['container', 'Card and one Card.Section around the PR\'s inner markup', ContainerCard],
];

const AchievementsHarness = () => (
  <div data-harness-root className="p-4 bg-white" style={{ width: 1233 }}>
    {variants.map(([name, label, Component]) => (
      <section key={name} data-harness={name} className="mb-4">
        <p className="mb-2"><code>{name}</code> {label}</p>
        <CardGrid columnSizes={{ xs: 4 }}>
          {cards.map((card) => (
            <Component key={card.certificateUrl} categoryLabel="Bootcamp" {...card} />
          ))}
        </CardGrid>
      </section>
    ))}
  </div>
);

export default AchievementsHarness;
