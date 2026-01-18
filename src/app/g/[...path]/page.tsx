import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Games Maker – Create Free Easy Games with our AI chatbot - Pikoo.ai',
  description:
    'Create AI games instantly with Pikoo’s free AI game creator. Use AI game generator tools to build, customize, and launch games easily - no coding required. just with prompts',
};

export default async function GamePage({ params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  
  const gamePath = path.length > 0 ? path.join('/') : '';
  const iframeSrc = `https://game.pikoo.ai/${gamePath}${gamePath ? '/' : ''}`;

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        margin: 0,
        padding: 0,
        overflow: 'hidden', // Prevents double scrollbars
      }}
    >
      <iframe
        src={iframeSrc}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block', // Removes tiny bottom gap/whitespace
        }}
        title="Game Frame"
        allow="fullscreen; autoplay; keyboard-interactive"
      />
    </div>
  );
}