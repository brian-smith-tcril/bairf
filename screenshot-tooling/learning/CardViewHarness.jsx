// Throwaway harness: renders the course-exit recommendations card inside the same
// DataTable and CardView setup as CourseRecommendations.jsx, with made-up courses.
import React from 'react';
import { DataTable, CardView } from '@openedx/paragon';

import { CourseCard } from './courseware/course/course-exit/CourseRecommendations';
import './style.scss';

const swatch = (color) => `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="378" height="225"><rect width="378" height="225" fill="${color}"/></svg>`,
)}`;

const recommendations = [
  { title: 'Introduction to Data Analysis', image: { src: swatch('#5B8DB8') }, owners: [{ key: 'OpenedX' }], marketingUrl: 'https://example.com/data' },
  { title: 'Writing for the Web: Clear Content for Busy Readers', image: { src: swatch('#8FB996') }, owners: [{ key: 'ExampleU' }, { key: 'SampleX' }], marketingUrl: 'https://example.com/writing' },
  { title: 'Foundations of Project Management', image: { src: swatch('#C9A66B') }, owners: [{ key: 'OpenedX' }], marketingUrl: 'https://example.com/pm' },
  { title: 'Statistics in Practice', image: { src: swatch('#B87B8D') }, owners: [{ key: 'ExampleU' }], marketingUrl: 'https://example.com/stats' },
];

const CardViewHarness = () => (
  <section data-harness="recommendations" className="p-4">
    <div className="course-recommendations d-flex flex-column align-items-center" data-testid="course-recommendations">
      <h2 className="text-center mb-3">Keep building your skills with these courses!</h2>
      <div className="mb-2 mt-3">
        <DataTable
          isPaginated
          itemCount={recommendations.length}
          data={recommendations}
          columns={[{ Header: 'Title', accessor: 'title' }]}
          initialState={{ pageSize: 3, pageIndex: 0 }}
        >
          <CardView CardComponent={CourseCard} />
        </DataTable>
      </div>
    </div>
  </section>
);

export default CardViewHarness;
