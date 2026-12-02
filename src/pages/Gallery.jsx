import { AlbumSection } from '../components/content/entries.jsx';
import { EmptyState, PageIntro } from '../components/ui/primitives.jsx';
import { DemoGallery } from '../components/content/PresentationExamples.jsx';

export default function Gallery({ page, data, urls }) {
  return (
    <>
      <PageIntro page={page} />
      <div className="container section">
        {data.albums.length ? (
          data.albums.map((album) => (
            <AlbumSection
              key={album.id}
              album={album}
              event={data.eventsById.get(album.eventId)}
              urls={urls}
            />
          ))
        ) : (
          <EmptyState href={urls.href('/events/')} label="Visit Events">
            Club photographs will appear here after approval.
          </EmptyState>
        )}

        {urls.demo && (
          <div className="section-gap">
            <DemoGallery urls={urls} />
          </div>
        )}
      </div>
    </>
  );
}
