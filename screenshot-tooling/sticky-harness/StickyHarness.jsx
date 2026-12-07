// Throwaway harness: Paragon's Sticky with Cards scrolling under it. Nothing from the dashboard.
import { Card, Sticky } from '@openedx/paragon';

const StickyHarness = () => (
  <div id="sticky-harness" style={{ height: '300px', overflow: 'auto', border: '2px dashed grey' }}>
    <Sticky className="bg-white p-3">Sticky heading</Sticky>
    {[1, 2, 3, 4].map((n) => (
      <Card key={n} className="m-3">
        <Card.Header title={`Card ${n}`} />
        <Card.Section>Scrolls under the sticky heading.</Card.Section>
      </Card>
    ))}
  </div>
);

export default StickyHarness;
