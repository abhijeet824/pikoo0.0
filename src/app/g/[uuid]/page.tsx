
import { Metadata } from 'next';



export const metadata: Metadata = {
  title: 'AI Games Maker – Create Free Easy Games with our AI chatbot - Pikoo.ai',
  description:
    'Create AI games instantly with Pikoo’s free AI game creator. Use AI game generator tools to build, customize, and launch games easily - no coding required. just with prompts',
};

export default async function GamePage({ params }: { params: Promise<{ uuid: string }> }) {
  const { uuid } = await params;
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', margin: 0, backgroundColor: '#f0f0f0' }}>
      <iframe
        src={`https://game.pikoo.ai/${uuid}/`}
        style={{ width: '80%', height: '80%', border: 'none', maxWidth: '1200px', maxHeight: '800px' }}
        title="Game Frame"
      />
    </div>
  );
}