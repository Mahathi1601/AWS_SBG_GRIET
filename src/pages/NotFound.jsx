import { ActionLink, PageIntro } from '../components/ui/primitives.jsx';

export default function NotFound({ page, urls }) {
  return (
    <>
      <PageIntro page={page} />
      <div className="container section">
        <ActionLink primary href={urls.href('/')}>
          Return home
        </ActionLink>
      </div>
    </>
  );
}
