'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { exchangeCodeForToken, saveSpotifyTokens } from '@/lib/spotify';

export default function SpotifyCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const code = searchParams.get('code');
    const error = searchParams.get('error');

    if (error) {
      console.error('Spotify auth error:', error);
      router.push('/');
      return;
    }

    if (code) {
      exchangeCodeForToken(code)
        .then((tokens) => {
          saveSpotifyTokens(tokens);
          router.push('/');
        })
        .catch((err) => {
          console.error('Failed to exchange code:', err);
          router.push('/');
        });
    }
  }, [searchParams, router]);

  return (
    <div className="min-h-screen flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #FFE5E5 0%, #E3F2FD 100%)',
      }}
    >
      <div className="text-center">
        <div className="text-4xl mb-4">🎵</div>
        <div className="text-2xl font-semibold" style={{ color: '#FF6B6B' }}>
          Connecting to Spotify...
        </div>
        <div className="text-lg mt-2" style={{ color: '#5D6D7E' }}>
          Please wait
        </div>
      </div>
    </div>
  );
}
