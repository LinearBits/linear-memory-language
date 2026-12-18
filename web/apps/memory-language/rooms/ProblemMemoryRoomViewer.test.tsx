/** @vitest-environment happy-dom */
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import type { ProblemMemoryRoom } from "@/lib/memory/problemMemoryRoom";
import type { MemoryRoomPayload } from "@/lib/memory/roomSpec";
import { depthRoomLookup } from "@/surfaces/learning/learn/memory-room/localDepthRoomLookup";
import { ProblemMemoryRoomViewer } from "./ProblemMemoryRoomViewer";

vi.mock("@/surfaces/learning/learn/memory-room/MemoryRoomDialogShell", () => ({
  MemoryRoomDialogShell: ({
    header,
    actions,
  }: {
    header: ReactNode;
    actions?:
      ReactNode | ((context: { showExpandedContent: boolean }) => ReactNode);
  }) => (
    <div role="dialog" data-header-actions={actions ? "present" : "none"}>
      <header>
        {header}
        {typeof actions === "function"
          ? actions({ showExpandedContent: false })
          : actions}
      </header>
    </div>
  ),
}));

vi.mock("./useMemoryRoomSceneSpec", () => ({
  useMemoryRoomSceneSpec: () => ({ turn: "A quiet turn." }),
}));

vi.mock("./decoder", () => ({
  useMemoryRoomScene: () => ({
    pinnedFocus: null,
    clearFocus: () => undefined,
  }),
}));

const providerSpy = vi.fn();

vi.mock("./study", () => ({
  MemoryRoomStudyProvider: ({
    children,
    ...props
  }: {
    children: ReactNode;
    pageHref?: string;
    controls?: readonly string[];
  }) => {
    providerSpy(props);
    return children;
  },
  MemoryRoomStudyCode: () => null,
  MemoryRoomStudyPlate: () => null,
  MemoryRoomStudyRail: () => null,
  MemoryRoomStudyToolbar: () => null,
  useMemoryRoomStudy: () => ({}),
}));

const room: ProblemMemoryRoom = {
  id: "problem",
  kind: "problem",
  sceneId: "problem",
  name: "Two sum",
  variant: null,
  blurb: "A cabinet of keys.",
  imageLogicalPath: "rooms/key-cabinet",
  imageAssetKey: "key-cabinet",
  imageWidth: 100,
  imageHeight: 80,
  imageUrl: "/rooms/key-cabinet.png",
  gifUrl: null,
  videoUrl: null,
};

const payload = { summary: { turn: "A quiet turn." } } as MemoryRoomPayload;

describe("ProblemMemoryRoomViewer header", () => {
  it("names the solution, includes the full memory room link, and leaves utility actions out of the header", () => {
    render(
      <ProblemMemoryRoomViewer
        open
        onClose={() => undefined}
        room={room}
        rooms={[room]}
        roomIndex={0}
        roomCount={1}
        itemId="prep-arrays-two-sum"
        label="Two sum"
        payload={payload}
        onStepRoom={() => undefined}
        difficulty="easy"
      />,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog.getAttribute("data-header-actions")).toBe("present");
    expect(screen.getByText("Solution 1 · Hash map")).toBeTruthy();
    const fullRoomLink = screen.getByRole("link", {
      name: "Open full memory room",
    });
    expect(fullRoomLink.getAttribute("href")).toBe(
      "/learn/memory/rooms#p/prep-arrays-two-sum/plate/problem",
    );
    expect(providerSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        pageHref: "/learn/memory/rooms#p/prep-arrays-two-sum/plate/problem",
        controls: expect.arrayContaining(["page"]),
      }),
    );
    expect(
      screen.queryByRole("button", { name: /Dojo|Scratch|Canvas/ }),
    ).toBeNull();
  });

  it("lays the depth room’s own scene instead of the primary payload", async () => {
    providerSpy.mockClear();
    const alternate = depthRoomLookup("prep-arrays-two-sum")?.second;
    if (!alternate)
      throw new Error("the two-sum second-solution room is missing");
    render(
      <ProblemMemoryRoomViewer
        open
        onClose={() => undefined}
        room={alternate}
        difficulty="easy"
        rooms={[alternate]}
        roomIndex={0}
        roomCount={1}
        itemId="prep-arrays-two-sum"
        label="Two sum"
        payload={payload}
        onStepRoom={() => undefined}
      />,
    );

    await waitFor(() =>
      expect(providerSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          subject: expect.objectContaining({
            turn: expect.stringContaining("Quest checks one later partner"),
          }),
        }),
      ),
    );
  });
});
