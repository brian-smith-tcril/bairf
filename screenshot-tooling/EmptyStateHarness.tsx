// Throwaway: renders the empty state of the achievements tab as the PR has it and as a Paragon Card, at the
// width of the Figma frame, and a row of the certificate-like icons Paragon ships.
import { Card, Icon, Stack } from '@openedx/paragon';
import {
  Award, BadgeIcon, CardMembership, Grade, MilitaryTech, School, Verified, VerifiedBadge, WorkspacePremium,
} from '@openedx/paragon/icons';
import type { ReactNode } from 'react';

import { PathwayAchievements } from '../PathwayAchievements';

import '@src/style.scss';

const Heading = () => <h1 className="h2 mb-4">Your achievements</h1>;

// The PR's NoAchievements at 6e408903bb, copied, since the real one now carries the suggestion
const PrEmpty = () => (
  <>
    <Heading />
    <div className="d-flex flex-column align-items-center justify-content-center text-center bg-light-200 py-5 px-3">
      <Icon src={CardMembership} size="lg" className="text-info-800 mb-3" />
      <p className="h4 mb-0">No achievements earned yet.</p>
    </div>
  </>
);

const text = 'No achievements earned yet.';

// The suggestion as drafted: classes on the section and the icon
const ClassesEmpty = () => (
  <Card variant="muted">
    <Card.Section className="text-center py-5">
      <Icon src={CardMembership} size="lg" className="text-info-800 mx-auto mb-3" />
      <h2 className="h3">{text}</h2>
    </Card.Section>
  </Card>
);

// A Stack carries the gap as a prop and the centering as one class; the icon keeps only its color
const StackEmpty = ({ sectionClassName = 'py-5', iconSize = 'lg', iconClassName = 'text-info-800' }: {
  sectionClassName?: string; iconSize?: 'lg' | 'inline'; iconClassName?: string;
}) => (
  <Card variant="muted">
    <Card.Section className={sectionClassName}>
      <Stack gap={3} className="align-items-center">
        <Icon src={CardMembership} size={iconSize} className={iconClassName} />
        <h2 className="h3">{text}</h2>
      </Stack>
    </Card.Section>
  </Card>
);

const Narrow = ({ children }: { children: ReactNode }) => <div style={{ width: 300 }}>{children}</div>;

const icons = {
  CardMembership, WorkspacePremium, MilitaryTech, Award, VerifiedBadge, Verified, Grade, School, BadgeIcon,
};

const Icons = () => (
  <div className="d-flex">
    {Object.entries(icons).map(([name, src]) => (
      <div key={name} data-icon={name} className="text-center mr-4">
        <Icon src={src} size="lg" className="text-info-800" />
        <div className="x-small">{name}</div>
      </div>
    ))}
  </div>
);

const variants: [string, string, ReactNode][] = [
  ['pr', 'NoAchievements as in the PR at 6e408903bb (a copy)', <PrEmpty />],
  ['suggestion', 'The real PathwayAchievements with no achievements, with the suggestion applied: Card.Section.py-5.5.text-center > Stack gap={3} .align-items-center > Icon lg + h2.h3', <PathwayAchievements achievements={[]} categoryLabel="Bootcamp" />],
  ['figma-padding', 'stack-text-center with py-5.5 in place of py-5', <><Heading /><StackEmpty sectionClassName="py-5.5 text-center" /></>],
  ['stack', 'Card.Section.py-5 > Stack gap={3} .align-items-center > Icon lg .text-info-800 + h2.h3', <><Heading /><StackEmpty /></>],
  ['stack-text-center', 'The same with text-center on the Card.Section', <><Heading /><StackEmpty sectionClassName="py-5 text-center" /></>],
  ['inline-display-1', 'stack-text-center with Icon size="inline" .display-1 (0.8em of 60px)', <><Heading /><StackEmpty sectionClassName="py-5 text-center" iconSize="inline" iconClassName="display-1 text-info-800" /></>],
  ['inline-display-2', 'stack-text-center with Icon size="inline" .display-2 (0.8em of 78px)', <><Heading /><StackEmpty sectionClassName="py-5 text-center" iconSize="inline" iconClassName="display-2 text-info-800" /></>],
  ['narrow-classes', 'The drafted suggestion in a 300px column', <Narrow><ClassesEmpty /></Narrow>],
  ['narrow-stack', 'stack in a 300px column', <Narrow><StackEmpty /></Narrow>],
  ['narrow-stack-text-center', 'stack-text-center in a 300px column', <Narrow><StackEmpty sectionClassName="py-5 text-center" /></Narrow>],
  ['icons', 'Paragon icons at size="lg" with text-info-800', <Icons />],
];

const EmptyStateHarness = () => (
  <div data-harness-root className="p-4 bg-white" style={{ width: 1152 }}>
    {variants.map(([name, label, content]) => (
      <section key={name} data-harness={name} className="mb-5">
        <p className="mb-2 small"><code>{name}</code> {label}</p>
        {content}
      </section>
    ))}
  </div>
);

export default EmptyStateHarness;
