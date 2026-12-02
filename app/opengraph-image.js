import { ImageResponse } from 'next/og';
import { OgCard } from '../lib/og-card';

export const alt = 'Logos Nova. AI that holds up in finance and operations, not just in a demo.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(<OgCard />, { ...size });
}
