import { Component, useState, type ReactNode } from 'react';

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<
  { roomId: string; children: ReactNode; failure: ReactNode },
  { failed: boolean; roomId: string }
> {
  override state = { failed: false, roomId: this.props.roomId };

  static getDerivedStateFromProps(
    props: { roomId: string },
    state: { failed: boolean; roomId: string },
  ) {
    if (props.roomId !== state.roomId) {
      return { failed: false, roomId: props.roomId };
    }
    return null;
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    return this.state.failed ? this.props.failure : this.props.children;
  }
}

interface RoomSceneHostProps {
  roomId: string;
  children: ReactNode;
  unavailable: ReactNode;
  failure: ReactNode;
}

export function RoomSceneHost({ roomId, children, unavailable, failure }: RoomSceneHostProps) {
  const [supported] = useState(supportsWebGL);
  if (!supported) return unavailable;
  return (
    <SceneBoundary roomId={roomId} failure={failure}>
      {children}
    </SceneBoundary>
  );
}
