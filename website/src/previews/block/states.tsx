// Live versions of the examples on docs/block/states.
import { EmptyState, ErrorState, LoadingState } from "@tvui-kit/block/states";

export const empty = () => (
  <EmptyState width={1600} title="Your list is empty" message="Add movies and series to watch them later." actionLabel="Browse titles" onAction={() => console.log("browse")} />
);

export const error = () => (
  <ErrorState width={1600} message="We could not load this page. Check your connection and try again." code="Error 1042" onRetry={() => console.log("retry")} onBack={() => console.log("back")} />
);

export const loading = () => <LoadingState layout="grid" rows={2} count={6} cardWidth={200} />;
