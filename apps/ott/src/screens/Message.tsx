import { Box, useTheme } from "@tvui-kit/component";
import { EmptyState, ErrorState } from "@tvui-kit/block/states";
import { back, showSection } from "../router";

/** The empty and error screens, reached from Settings. */
export function Message(props: { kind: "downloads" | "offline" }) {
  const theme = useTheme();
  return (
    <Box width={1920} height={1080} color={theme.colors.background} direction="row" justify="center" align="center">
      {props.kind === "downloads" ? (
        <EmptyState
          title="No downloads yet"
          message="Titles you download to watch offline will show up here."
          actionLabel="Browse movies"
          onAction={() => showSection("movies")}
        />
      ) : (
        <ErrorState message="We could not reach the service. Check your connection and try again." code="Error 1042 (demo)" onRetry={back} retryLabel="Try again" onBack={back} />
      )}
    </Box>
  );
}
