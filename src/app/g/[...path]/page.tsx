import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Games Maker – Create Free Easy Games with our AI chatbot - Pikoo.ai',
  description: 'Create AI games instantly with Pikoo’s free AI game creator.',
};

export default async function GamePage({ params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const gamePath = path.length > 0 ? path.join('/') : '';
  const iframeSrc = `https://game.pikoo.ai/${gamePath}${gamePath ? '/' : ''}`;

  return (
    <div
      style={{
        position: 'fixed', // Fixed position locks it to the viewport
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden', // Strictly disables scrolling on the container
        margin: 0,
        padding: 0,
      }}
    >
      <iframe
        src={iframeSrc}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
          overflow: 'hidden', // Tells the iframe not to show its own scrollbars
        }}
        scrolling="no" // Legacy attribute that still works best for disabling iframe bars
        title="Game Frame"
        allow="fullscreen; autoplay; keyboard-interactive"
      />
    </div>
  );
}