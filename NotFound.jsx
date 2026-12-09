import { Empty, BackToList } from '../components/States';

export default function NotFound() {
  return (
    <div className="wrap py-16">
      <Empty title="Page not found" action={<BackToList />}>The address may be wrong or the page may have moved.</Empty>
    </div>
  );
}
