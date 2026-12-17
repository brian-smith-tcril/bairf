// Throwaway: CertificateCard rebuilt on Paragon's Card, for the review's comparison renders.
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

// 1. Card's own slots and nothing else: no className anywhere.
export const SlotsCard = ({
  credentialId, displayName, providerName, completedOn, isOverarching, categoryLabel,
}: CertificateCardProps) => (
  <Card variant={isOverarching ? 'light' : 'muted'}>
    <Card.Header
      size="sm"
      title={displayName}
      subtitle={(
        <Stack direction="horizontal" gap={1}>
          <Icon src={Article} size="sm" />
          <FormattedMessage
            {...(isOverarching ? messages.pathwayCertificate : messages.itemCertificate)}
            values={{ categoryLabel }}
          />
        </Stack>
      )}
    />
    <Card.Section>
      <div>{providerName}</div>
      <div><CompletedOn completedOn={completedOn} /></div>
    </Card.Section>
    <Card.Footer
      isStacked
      textElement={(
        <>
          <div><FormattedMessage {...messages.credentialId} /></div>
          <div>{credentialId}</div>
        </>
      )}
    >
      <Button><FormattedMessage {...messages.viewCertificateButton} /></Button>
    </Card.Footer>
  </Card>
);

// 2. Card's slots, plus only the utility classes the design needs.
// The label sits above the name inside the Header's title, as the catalog's CatalogCardTitle does with the org.
export const SlotsUtilitiesCard = ({
  credentialId, displayName, providerName, completedOn, isOverarching, categoryLabel,
}: CertificateCardProps) => (
  <Card
    variant={isOverarching ? 'light' : 'muted'}
    className={isOverarching ? 'bg-primary-100 border border-primary-300' : undefined}
  >
    <Card.Header
      size="sm"
      title={(
        <>
          <Stack direction="horizontal" gap={1} className="small font-weight-normal">
            <Icon src={Article} className="text-info-800" />
            <FormattedMessage
              {...(isOverarching ? messages.pathwayCertificate : messages.itemCertificate)}
              values={{ categoryLabel }}
            />
          </Stack>
          <h3 className="h4 mb-0">{displayName}</h3>
        </>
      )}
    />
    <Card.Section className="small">
      <Stack gap={4}>
        <div>
          <div className="text-gray-500">{providerName}</div>
          <div><CompletedOn completedOn={completedOn} /></div>
        </div>
        <div>
          <Button><FormattedMessage {...messages.viewCertificateButton} /></Button>
        </div>
      </Stack>
    </Card.Section>
    <Card.Footer
      textElement={(
        <>
          <div><FormattedMessage {...messages.credentialId} /></div>
          <div>{credentialId}</div>
        </>
      )}
    />
  </Card>
);

// 2b. The same, plus two classes for what still differs from the Figma frame:
// no shadow under the bordered card, and the credential ID in the provider's gray.
export const SlotsCloserCard = ({
  credentialId, displayName, providerName, completedOn, isOverarching, categoryLabel,
}: CertificateCardProps) => (
  <Card
    variant={isOverarching ? 'light' : 'muted'}
    className={isOverarching ? 'bg-primary-100 border border-primary-300 shadow-none' : undefined}
  >
    <Card.Header
      size="sm"
      title={(
        <>
          <Stack direction="horizontal" gap={1} className="small font-weight-normal">
            <Icon src={Article} className="text-info-800" />
            <FormattedMessage
              {...(isOverarching ? messages.pathwayCertificate : messages.itemCertificate)}
              values={{ categoryLabel }}
            />
          </Stack>
          <h3 className="h4 mb-0">{displayName}</h3>
        </>
      )}
    />
    <Card.Section className="small">
      <Stack gap={4}>
        <div>
          <div className="text-gray-500">{providerName}</div>
          <div><CompletedOn completedOn={completedOn} /></div>
        </div>
        <div>
          <Button><FormattedMessage {...messages.viewCertificateButton} /></Button>
        </div>
      </Stack>
    </Card.Section>
    <Card.Footer
      textElement={(
        <div className="text-gray-500">
          <div><FormattedMessage {...messages.credentialId} /></div>
          <div>{credentialId}</div>
        </div>
      )}
    />
  </Card>
);

// 3. Card as the container only: one Card.Section around the PR's own inner markup.
export const ContainerCard = ({
  credentialId, displayName, providerName, completedOn, isOverarching, categoryLabel,
}: CertificateCardProps) => (
  <Card
    variant={isOverarching ? 'light' : 'muted'}
    className={isOverarching ? 'bg-primary-100 border border-primary-300' : undefined}
  >
    <Card.Section>
      <Stack gap={3}>
        <Stack>
          <Stack direction="horizontal" gap={1}>
            <Icon className="text-info-800" src={Article} />
            <span className="small">
              <FormattedMessage
                {...(isOverarching ? messages.pathwayCertificate : messages.itemCertificate)}
                values={{ categoryLabel }}
              />
            </span>
          </Stack>
          <h3 className="h4">{displayName}</h3>
        </Stack>
        <Stack>
          <span className="text-gray-500 small">{providerName}</span>
          <span className="small"><CompletedOn completedOn={completedOn} /></span>
        </Stack>
        <Button className="w-75"><FormattedMessage {...messages.viewCertificateButton} /></Button>
        <Stack>
          <span className="text-gray-500 small"><FormattedMessage {...messages.credentialId} /></span>
          <span className="text-gray-500 small">{credentialId}</span>
        </Stack>
      </Stack>
    </Card.Section>
  </Card>
);
