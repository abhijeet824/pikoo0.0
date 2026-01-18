import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Games Maker – Create Free Easy Games with our AI chatbot - Pikoo.ai',
  description:
    'Create AI games instantly with Pikoo’s free AI game creator. Use AI game generator tools to build, customize, and launch games easily - no coding required. just with prompts',
};

export default async function GamePage({ params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  
  // Join segments back into a path (can be empty → root game)
  const gamePath = path.length > 0 ? path.join('/') : '';
  
  // Optional: add trailing slash if your game subdomain expects it
  const iframeSrc = `https://game.pikoo.ai/${gamePath}${gamePath ? '/' : ''}`;

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        margin: 0,
        backgroundColor: '#f0f0f0',
      }}
    >
      <iframe
        src={iframeSrc}
        style={{
          width: '80%',
          height: '80%',
          border: 'none',
          maxWidth: '1200px',
          maxHeight: '800px',
        }}
        title="Game Frame"
        allow="fullscreen"
      />
    </div>
  );
}