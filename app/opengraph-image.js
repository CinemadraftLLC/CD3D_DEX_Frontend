import { ImageResponse } from 'next/og';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'CD3D, the token of CinemaDraft';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, background: '#1D162D', color: '#fff' }}>
      <div style={{ fontSize: 150, color: '#FF0144', display: 'flex' }}>CD3D</div>
      <div style={{ fontSize: 52, display: 'flex' }}>Where DeFi and Gaming meet—lights, camera, token.</div>
      <div style={{ fontSize: 34, color: '#75E4AA', marginTop: 30, display: 'flex' }}>cd3d.app</div>
    </div>, size);
}
