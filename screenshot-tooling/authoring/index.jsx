// Throwaway harness: renders authoring's real card components inside a real
// DataTable and CardView with made-up rows. No backend, no sign-in.
import './index.scss';

import React from 'react';
import { createRoot } from 'react-dom/client';
import { IntlProvider } from '@edx/frontend-platform/i18n';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CardView, Container, DataTable, TextFilter } from '@openedx/paragon';

import GalleryCard from './files-and-videos/generic/table-components/GalleryCard';
import FileThumbnail from './files-and-videos/files-page/FileThumbnail';
import { TaxonomyCard } from './taxonomy/taxonomy-card';

// frontend-build emits Paragon's and the brand's stylesheets as separate files and
// frontend-platform links them at the start of <head>; without the platform's
// AppProvider the harness links the same files in the same place.
/* global PARAGON_THEME */
[
  PARAGON_THEME.paragon.themeUrls.core.fileName,
  PARAGON_THEME.brand.themeUrls.core.fileName,
  PARAGON_THEME.paragon.themeUrls.variants.light.fileName,
  PARAGON_THEME.brand.themeUrls.variants.light.fileName,
].reverse().forEach((fileName) => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `/authoring/${fileName}`;
  document.head.insertAdjacentElement('afterbegin', link);
});

const swatch = (color) => `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="272" height="152"><rect width="272" height="152" fill="${color}"/></svg>`,
)}`;

const files = [
  { id: 'file-1', displayName: 'course-banner.png', wrapperType: 'image', contentType: 'image/png', thumbnail: null, externalUrl: swatch('#5B8DB8'), locked: false },
  { id: 'file-2', displayName: 'syllabus.pdf', wrapperType: 'document', contentType: 'application/pdf', thumbnail: null, externalUrl: 'https://example.com/syllabus.pdf', locked: false },
  { id: 'file-3', displayName: 'week-1-diagram.png', wrapperType: 'image', contentType: 'image/png', thumbnail: null, externalUrl: swatch('#8FB996'), locked: true },
  { id: 'file-4', displayName: 'grading-script.py', wrapperType: 'code', contentType: 'text/x-python', thumbnail: null, externalUrl: 'https://example.com/grading-script.py', locked: false },
  { id: 'file-5', displayName: 'lecture-notes-with-a-rather-long-file-name.docx', wrapperType: 'document', contentType: 'application/msword', thumbnail: null, externalUrl: 'https://example.com/notes.docx', locked: false },
  { id: 'file-6', displayName: 'intro-audio.mp3', wrapperType: 'audio', contentType: 'audio/mpeg', thumbnail: null, externalUrl: 'https://example.com/intro.mp3', locked: false },
];

const noop = () => {};
const thumbnailPreview = (props) => FileThumbnail(props);
const fileCard = ({ className, original }) => (
  <GalleryCard
    {...{
      handleLockFile: noop,
      handleBulkDownload: noop,
      handleOpenDeleteConfirmation: noop,
      handleOpenFileInfo: noop,
      thumbnailPreview,
      className,
      original,
      fileType: 'file',
      permissions: { canEditFiles: true, canDeleteFiles: true },
    }}
  />
);

// Mirrors FileTable.jsx's DataTable and CardView props.
const FilesExample = () => (
  <div className="files-table">
    <DataTable
      isFilterable
      isSortable
      isSelectable
      isPaginated
      defaultColumnValues={{ Filter: TextFilter }}
      initialState={{ pageSize: 50 }}
      columns={[{ Header: 'File name', accessor: 'displayName' }, { Header: 'Type', accessor: 'wrapperType' }]}
      itemCount={files.length}
      pageCount={1}
      data={files}
    >
      <div data-testid="files-data-table" className="bg-light-200">
        <DataTable.TableControlBar />
        <hr className="mb-5 border-light-700" />
        <CardView
          CardComponent={fileCard}
          columnSizes={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 2 }}
          selectionPlacement="left"
          skeletonCardCount={6}
        />
        <DataTable.TableFooter />
      </div>
    </DataTable>
  </div>
);

const taxonomies = [
  { id: 1, name: 'Subject areas', description: 'The subject areas a course or unit belongs to, used to group content across the catalog.', readOnly: false, tagsCount: 42, canChangeTaxonomy: true, canDeleteTaxonomy: true, canTagObject: true, taxonomyType: 'tags', orgsCount: 3 },
  { id: 2, name: 'Languages', description: 'Languages that the content is available in. This taxonomy is provided by the system and cannot be edited.', readOnly: true, tagsCount: 180, canChangeTaxonomy: false, canDeleteTaxonomy: false, canTagObject: true, taxonomyType: 'tags', orgsCount: 0 },
  { id: 3, name: 'Difficulty', description: 'How demanding the content is for a learner who is new to the subject.', readOnly: false, tagsCount: 4, canChangeTaxonomy: true, canDeleteTaxonomy: true, canTagObject: true, taxonomyType: 'tags', orgsCount: 0 },
];

// Mirrors TaxonomyListPage.tsx's DataTable and CardView props.
const TaxonomyExample = () => (
  <div className="bg-light-400 mt-1">
    <Container size="xl">
      <DataTable
        disableElevation
        data={taxonomies}
        itemCount={taxonomies.length}
        columns={[
          { Header: 'id', accessor: 'id' },
          { Header: 'name', accessor: 'name' },
          { Header: 'description', accessor: 'description' },
          { Header: 'readOnly', accessor: 'readOnly' },
          { Header: '', accessor: 'tagsCount' },
        ]}
      >
        <CardView className="bg-light-400 p-5" CardComponent={(row) => TaxonomyCard(row)} />
      </DataTable>
    </Container>
  </div>
);

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <IntlProvider locale="en">
    <MemoryRouter>
      <QueryClientProvider client={queryClient}>
        <section data-harness="files" className="p-4"><FilesExample /></section>
        <section data-harness="taxonomy"><TaxonomyExample /></section>
      </QueryClientProvider>
    </MemoryRouter>
  </IntlProvider>,
);
