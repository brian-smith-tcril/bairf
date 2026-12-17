// Throwaway: CertificateCard rebuilt on Paragon's Card, for the review's comparison renders.
import classNames from 'classnames';
import {
  Button, Card, Icon, Stack,
} from '@openedx/paragon';
import { Article } from '@openedx/paragon/icons';
import { FormattedDate, FormattedMessage } from '@openedx/frontend-base';

import type { CertificateCardProps } from '../CertificateCard';
import messages from '../messages';

const CompletedOn = ({ completedOn }: { completedOn: string }) => (
  <FormattedMessage
    {...messages.completed}
    values={{
      date: (
        <FormattedDate value={completedOn} day="numeric" month="short" year="numeric" timeZone="UTC" />
      ),
    }}
  />
);

// Two versions of the same card, for choosing between them element by element.
// They differ only where a "differs" comment says so.

// Semantic: every text uses the Paragon class named after its Figma style.
export const SemanticCard = ({
  credentialId, displayName, providerName, completedOn, isOverarching, categoryLabel,
}: CertificateCardProps) => {
  const subtitle = isOverarching ? messages.pathwayCertificate : messages.itemCertificate;

  return (
    <Card
      variant="muted"
      className={classNames({ 'bg-primary-100 border border-primary-300': isOverarching })}
    >
      <Card.Header
        size="sm"
        title={(
          <>
            {/* differs: Body/Extra Small is the x-small class, 13.5px here */}
            <Stack direction="horizontal" gap={1} className="x-small font-weight-normal">
              <Icon src={Article} className="text-info-800" />
              <FormattedMessage {...subtitle} values={{ categoryLabel }} />
            </Stack>
            <h3 className="h5">{displayName}</h3>
          </>
        )}
      />
      <Card.Section className="micro pt-0">
        <Stack gap={3.5}>
          <div>
            <div className="text-gray-500">{providerName}</div>
            <div><CompletedOn completedOn={completedOn} /></div>
          </div>
          <div>
            <Button size="sm"><FormattedMessage {...messages.viewCertificateButton} /></Button>
          </div>
        </Stack>
      </Card.Section>
      <Card.Footer
        textElement={(
          // differs: the footer's own text size, the x-small token, 13.5px
          <>
            <div><FormattedMessage {...messages.credentialId} /></div>
            <div>{credentialId}</div>
          </>
        )}
      />
    </Card>
  );
};

// Visual: the Figma's pixel sizes, with a custom size where no Paragon class gives it.
export const VisualCard = ({
  credentialId, displayName, providerName, completedOn, isOverarching, categoryLabel,
}: CertificateCardProps) => {
  const subtitle = isOverarching ? messages.pathwayCertificate : messages.itemCertificate;

  return (
    <Card
      variant="muted"
      className={classNames({ 'bg-primary-100 border border-primary-300': isOverarching })}
    >
      <Card.Header
        size="sm"
        title={(
          <>
            {/* differs: the Figma's 12px, which no body text class gives */}
            <Stack direction="horizontal" gap={1} className="font-weight-normal" style={{ fontSize: '0.75rem' }}>
              <Icon src={Article} className="text-info-800" />
              <FormattedMessage {...subtitle} values={{ categoryLabel }} />
            </Stack>
            <h3 className="h5">{displayName}</h3>
          </>
        )}
      />
      <Card.Section className="micro pt-0">
        <Stack gap={3.5}>
          <div>
            <div className="text-gray-500">{providerName}</div>
            <div><CompletedOn completedOn={completedOn} /></div>
          </div>
          <div>
            <Button size="sm"><FormattedMessage {...messages.viewCertificateButton} /></Button>
          </div>
        </Stack>
      </Card.Section>
      <Card.Footer
        textElement={(
          // differs: 12px, estimated from the screenshot, not read from Figma
          <div style={{ fontSize: '0.75rem' }}>
            <div><FormattedMessage {...messages.credentialId} /></div>
            <div>{credentialId}</div>
          </div>
        )}
      />
    </Card>
  );
};
