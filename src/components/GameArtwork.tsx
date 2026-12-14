import { useState } from 'react';
import { ASSET_PATHS } from '../data/games';
import { CountableObjectKey } from '../types/game';

export function BrandLogoMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logoBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="handFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7ED" />
          <stop offset="100%" stopColor="#FED7AA" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#logoBg)" />
      <rect x="7" y="7" width="50" height="22" rx="12" fill="white" fillOpacity="0.22" />
      <path
        d="M22 45V30a3 3 0 0 1 6 0v7h1V21a3 3 0 0 1 6 0v14h1V24a3 3 0 0 1 6 0v12h1v-7a2.8 2.8 0 0 1 5.6 0v13c0 7.5-5.5 12-13.2 12-6.8 0-12.4-4.2-13.4-9z"
        fill="url(#handFill)"
        stroke="#FB923C"
        strokeWidth="2"
      />
      <path
        d="M46 13l2.1 4.2 4.6.7-3.3 3.2.8 4.6-4.2-2.2-4.2 2.2.8-4.6-3.3-3.2 4.6-.7z"
        fill="#FACC15"
        stroke="#CA8A04"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ToyApple3D({ crossed = false, size = 48 }: { crossed?: boolean; size?: number }) {
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm" aria-hidden="true">
        <defs>
          <radialGradient id="appleRed" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF8A80" />
            <stop offset="55%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#B91C1C" />
          </radialGradient>
        </defs>
        <path d="M32 14c0-5 3-9 7-10" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M33 13c5-5 13-5 15 0-4 4-11 4-15 0z" fill="#34D399" stroke="#059669" strokeWidth="1.5" />
        <path
          d="M32 18c-9-4-20 2-20 15 0 13 9 24 16 24 3 0 4-1.5 4-1.5s1 1.5 4 1.5c7 0 16-11 16-24 0-13-11-19-20-15z"
          fill="url(#appleRed)"
        />
        <ellipse cx="22" cy="28" rx="4" ry="7" transform="rotate(-20 22 28)" fill="white" fillOpacity="0.35" />
      </svg>
      {crossed && (
        <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <line x1="12" y1="12" x2="52" y2="52" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <line x1="52" y1="12" x2="12" y2="52" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export function ToyObject3D({
  objectKey = 'apple',
  crossed = false,
  size = 44,
}: {
  objectKey?: CountableObjectKey;
  crossed?: boolean;
  size?: number;
}) {
  if (objectKey === 'apple') {
    return <ToyApple3D crossed={crossed} size={size} />;
  }

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <PictureIllustration pictureKey={objectKey} className="w-full h-full" />
      {crossed && (
        <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <line x1="12" y1="12" x2="52" y2="52" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <line x1="52" y1="12" x2="12" y2="52" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export function PictureIllustration({
  pictureKey,
  className = 'w-24 h-24',
}: {
  pictureKey: string;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (pictureKey === 'cat' && !imgError) {
    return (
      <img
        src={ASSET_PATHS.cat3d}
        alt="Ilustrasi 3D Kucing"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} rounded-2xl object-cover shadow-sm`}
      />
    );
  }

  switch (pictureKey) {
    case 'cat':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Kucing">
          <circle cx="50" cy="54" r="32" fill="#FDBA74" />
          <polygon points="24,38 28,16 44,28" fill="#FB923C" />
          <polygon points="76,38 72,16 56,28" fill="#FB923C" />
          <circle cx="38" cy="50" r="5" fill="#1E293B" />
          <circle cx="62" cy="50" r="5" fill="#1E293B" />
          <polygon points="46,58 54,58 50,64" fill="#F43F5E" />
          <path d="M44 66q6 6 12 0" stroke="#7C2D12" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'duck':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Bebek">
          <defs>
            <radialGradient id="duckGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#EAB308" />
            </radialGradient>
          </defs>
          <ellipse cx="52" cy="64" rx="28" ry="22" fill="url(#duckGrad)" />
          <circle cx="42" cy="36" r="18" fill="url(#duckGrad)" />
          <path d="M18 36c6-3 14-2 16 4-4 5-12 4-16-4z" fill="#FB923C" />
          <circle cx="38" cy="31" r="4" fill="#1E293B" />
          <circle cx="37" cy="29.5" r="1.4" fill="white" />
          <path d="M46 58c8-4 18 0 20 8-8 6-18 4-20-8z" fill="#FDE047" />
        </svg>
      );
    case 'rabbit':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Kelinci">
          <ellipse cx="38" cy="26" rx="8" ry="20" transform="rotate(-10 38 26)" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="62" cy="26" rx="8" ry="20" transform="rotate(10 62 26)" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="38" cy="27" rx="4" ry="13" transform="rotate(-10 38 27)" fill="#FBCFE8" />
          <ellipse cx="62" cy="27" rx="4" ry="13" transform="rotate(10 62 27)" fill="#FBCFE8" />
          <circle cx="50" cy="60" r="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="40" cy="56" r="4.5" fill="#1E293B" />
          <circle cx="60" cy="56" r="4.5" fill="#1E293B" />
          <ellipse cx="50" cy="64" rx="4" ry="3" fill="#FB7185" />
          <path d="M44 70q6 5 12 0" stroke="#64748B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'elephant':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Gajah">
          <circle cx="24" cy="48" r="18" fill="#7DD3FC" />
          <circle cx="76" cy="48" r="18" fill="#7DD3FC" />
          <circle cx="24" cy="48" r="11" fill="#BAE6FD" />
          <circle cx="76" cy="48" r="11" fill="#BAE6FD" />
          <circle cx="50" cy="50" r="26" fill="#38BDF8" />
          <path d="M45 55c0 16 4 24 12 24 5 0 6-5 3-7-4-2-5-8-5-17z" fill="#0EA5E9" />
          <circle cx="40" cy="44" r="4" fill="#0F172A" />
          <circle cx="60" cy="44" r="4" fill="#0F172A" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Ikan">
          <polygon points="74,50 92,32 92,68" fill="#FB923C" />
          <ellipse cx="48" cy="50" rx="30" ry="20" fill="#38BDF8" />
          <path d="M44 30c6-12 16-10 14 2z" fill="#FACC15" />
          <circle cx="30" cy="46" r="4.5" fill="white" />
          <circle cx="29" cy="46" r="2.2" fill="#0F172A" />
          <path d="M48 36c-4 8-4 20 0 28" stroke="#BAE6FD" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bird':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Burung">
          <ellipse cx="52" cy="58" rx="24" ry="18" fill="#38BDF8" />
          <circle cx="38" cy="38" r="15" fill="#0EA5E9" />
          <polygon points="24,38 12,42 25,46" fill="#FB923C" />
          <path d="M48 52c14-12 28-8 24 6-6 6-18 4-24-6z" fill="#BAE6FD" />
          <circle cx="34" cy="35" r="3" fill="#0F172A" />
          <line x1="48" y1="76" x2="48" y2="86" stroke="#D97706" strokeWidth="3" />
          <line x1="58" y1="76" x2="58" y2="86" stroke="#D97706" strokeWidth="3" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Kupu-kupu">
          <ellipse cx="30" cy="38" rx="18" ry="14" transform="rotate(-20 30 38)" fill="#A78BFA" />
          <ellipse cx="70" cy="38" rx="18" ry="14" transform="rotate(20 70 38)" fill="#A78BFA" />
          <ellipse cx="34" cy="62" rx="14" ry="11" transform="rotate(15 34 62)" fill="#F472B6" />
          <ellipse cx="66" cy="62" rx="14" ry="11" transform="rotate(-15 66 62)" fill="#F472B6" />
          <rect x="46" y="28" width="8" height="44" rx="4" fill="#334155" />
          <path d="M48 28c-4-8-10-10-12-8M52 28c4-8 10-10 12-8" stroke="#334155" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'turtle':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Kura-kura">
          <ellipse cx="32" cy="70" rx="8" ry="6" fill="#4ADE80" />
          <ellipse cx="66" cy="70" rx="8" ry="6" fill="#4ADE80" />
          <circle cx="80" cy="52" r="10" fill="#4ADE80" />
          <circle cx="83" cy="50" r="2.2" fill="#0F172A" />
          <path d="M22 60c0-20 14-30 28-30s28 10 28 30z" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <circle cx="50" cy="48" r="9" fill="#86EFAC" opacity="0.5" />
        </svg>
      );
    case 'apple':
      return <ToyApple3D size={84} />;
    case 'banana':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Pisang">
          <path d="M24 72c22 10 52-8 54-44-8 16-24 28-46 28-6 0-12 6-8 16z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <path d="M74 24l6-6" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Jeruk">
          <defs>
            <radialGradient id="orangeGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="54" r="30" fill="url(#orangeGrad)" />
          <path d="M50 24c4-8 14-8 16-2-6 4-12 4-16 2z" fill="#22C55E" />
          <circle cx="38" cy="40" r="5" fill="white" fillOpacity="0.3" />
        </svg>
      );
    case 'watermelon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Semangka">
          <path d="M16 44c0 22 15 36 34 36s34-14 34-36z" fill="#16A34A" />
          <path d="M22 44c0 17 12 28 28 28s28-11 28-28z" fill="#FB7185" />
          <circle cx="38" cy="54" r="2.2" fill="#1E293B" />
          <circle cx="50" cy="60" r="2.2" fill="#1E293B" />
          <circle cx="62" cy="54" r="2.2" fill="#1E293B" />
        </svg>
      );
    case 'carrot':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Wortel">
          <path d="M44 26c-8-10-4-16 2-12 2-8 10-8 10 0 6-4 10 2 2 12z" fill="#22C55E" />
          <polygon points="34,30 66,30 50,86" fill="#FB923C" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
          <line x1="42" y1="45" x2="54" y2="45" stroke="#FED7AA" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="45" y1="60" x2="53" y2="60" stroke="#FED7AA" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Buku">
          <rect x="18" y="20" width="64" height="62" rx="10" fill="#8B5CF6" />
          <rect x="26" y="20" width="54" height="56" rx="8" fill="#A78BFA" />
          <rect x="24" y="68" width="54" height="10" rx="4" fill="#FEF3C7" />
          <rect x="36" y="32" width="32" height="14" rx="4" fill="#FEF08A" />
        </svg>
      );
    case 'pencil':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Pensil">
          <g transform="rotate(-35 50 50)">
            <rect x="38" y="20" width="24" height="50" rx="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
            <rect x="38" y="14" width="24" height="10" rx="3" fill="#FB7185" />
            <polygon points="38,70 62,70 50,88" fill="#FDE68A" />
            <polygon points="46,81 54,81 50,88" fill="#1E293B" />
          </g>
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Bola">
          <defs>
            <radialGradient id="ballGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="100%" stopColor="#0284C7" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="36" fill="url(#ballGrad)" />
          <path d="M22 32c16 8 38 8 56 0" stroke="#FACC15" strokeWidth="7" fill="none" />
          <path d="M22 68c16-8 38-8 56 0" stroke="#34D399" strokeWidth="7" fill="none" />
          <ellipse cx="36" cy="30" rx="8" ry="5" transform="rotate(-25 36 30)" fill="white" fillOpacity="0.4" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Mobil">
          <path d="M22 52l10-18h36l10 18z" fill="#38BDF8" />
          <rect x="14" y="50" width="72" height="22" rx="8" fill="#0284C7" />
          <rect x="34" y="38" width="32" height="12" rx="4" fill="#E0F2FE" />
          <circle cx="30" cy="74" r="9" fill="#1E293B" />
          <circle cx="70" cy="74" r="9" fill="#1E293B" />
          <circle cx="30" cy="74" r="4" fill="#CBD5E1" />
          <circle cx="70" cy="74" r="4" fill="#CBD5E1" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Roket">
          <path d="M50 14c16 14 20 34 16 52H34c-4-18 0-38 16-52z" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M50 14c8 7 12 15 14 22H36c2-7 6-15 14-22z" fill="#FB923C" />
          <circle cx="50" cy="46" r="8" fill="#38BDF8" />
          <polygon points="34,54 20,70 36,68" fill="#EF4444" />
          <polygon points="66,54 80,70 64,68" fill="#EF4444" />
          <polygon points="44,68 56,68 50,86" fill="#FACC15" />
        </svg>
      );
    case 'ship':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Kapal">
          <polygon points="48,18 48,54 22,54" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <polygon points="52,24 76,54 52,54" fill="#FACC15" />
          <polygon points="16,58 84,58 72,76 28,76" fill="#0284C7" />
          <path d="M12 80q12-6 24 0t24 0 24 0" stroke="#38BDF8" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Jam">
          <circle cx="50" cy="52" r="32" fill="#38BDF8" />
          <circle cx="50" cy="52" r="26" fill="white" />
          <line x1="50" y1="52" x2="50" y2="34" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="52" x2="64" y2="56" stroke="#FB923C" strokeWidth="4" strokeLinecap="round" />
          <circle cx="50" cy="52" r="3.5" fill="#1E293B" />
        </svg>
      );
    case 'house':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Rumah">
          <rect x="22" y="46" width="56" height="38" rx="6" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <polygon points="14,50 50,18 86,50" fill="#FB923C" stroke="#EA580C" strokeWidth="2" />
          <rect x="42" y="58" width="16" height="26" rx="4" fill="#38BDF8" />
          <rect x="27" y="54" width="10" height="10" rx="2" fill="#BAE6FD" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Matahari">
          <circle cx="50" cy="50" r="24" fill="#FACC15" />
          <circle cx="42" cy="46" r="3.5" fill="#78350F" />
          <circle cx="58" cy="46" r="3.5" fill="#78350F" />
          <path d="M43 56q7 6 14 0" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="14"
              x2="50"
              y2="22"
              stroke="#FB923C"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Bulan">
          <path d="M62 20a28 28 0 1 0 18 48 22 22 0 1 1-18-48z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="72" cy="30" r="3" fill="#FEF08A" />
        </svg>
      );
    case 'rainbow':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Pelangi">
          <path d="M16 70a34 34 0 0 1 68 0" fill="none" stroke="#EF4444" strokeWidth="7" strokeLinecap="round" />
          <path d="M23 70a27 27 0 0 1 54 0" fill="none" stroke="#FACC15" strokeWidth="7" strokeLinecap="round" />
          <path d="M30 70a20 20 0 0 1 40 0" fill="none" stroke="#22C55E" strokeWidth="7" strokeLinecap="round" />
          <path d="M37 70a13 13 0 0 1 26 0" fill="none" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Daun">
          <path d="M50 14c22 6 30 26 24 48-16 14-34 14-48 0C20 40 28 20 50 14z" fill="#34D399" stroke="#059669" strokeWidth="3" />
          <path d="M50 20v56M50 40l14-8M50 54l-14-8" stroke="#ECFDF5" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Pohon">
          <rect x="42" y="56" width="16" height="28" rx="4" fill="#92400E" />
          <circle cx="50" cy="40" r="24" fill="#22C55E" />
          <circle cx="34" cy="48" r="16" fill="#16A34A" />
          <circle cx="66" cy="48" r="16" fill="#16A34A" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Bunga">
          <line x1="50" y1="54" x2="50" y2="86" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle
              key={deg}
              cx={50 + 18 * Math.cos((deg * Math.PI) / 180)}
              cy={40 + 18 * Math.sin((deg * Math.PI) / 180)}
              r="11"
              fill="#F472B6"
            />
          ))}
          <circle cx="50" cy="40" r="10" fill="#FACC15" />
        </svg>
      );
    case 'earth':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Planet Bumi">
          <circle cx="50" cy="50" r="34" fill="#0EA5E9" />
          <path d="M32 32c10-6 18 2 16 12-4 6-14 4-16-12zM58 46c12-4 18 10 10 22-8 8-18-6-10-22z" fill="#22C55E" />
          <ellipse cx="38" cy="30" rx="8" ry="4" fill="white" fillOpacity="0.3" />
        </svg>
      );
    case 'saturn':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Planet Saturnus">
          <circle cx="50" cy="50" r="24" fill="#A78BFA" />
          <ellipse cx="50" cy="50" rx="42" ry="12" transform="rotate(-18 50 50)" fill="none" stroke="#FACC15" strokeWidth="6" />
        </svg>
      );
    case 'mars':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Planet Mars">
          <circle cx="50" cy="50" r="32" fill="#EF4444" />
          <circle cx="38" cy="40" r="7" fill="#DC2626" />
          <circle cx="62" cy="58" r="9" fill="#DC2626" />
          <circle cx="34" cy="32" r="4" fill="white" fillOpacity="0.25" />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Mata">
          <path d="M14 50c12-20 60-20 72 0-12 20-60 20-72 0z" fill="white" stroke="#0284C7" strokeWidth="3" />
          <circle cx="50" cy="50" r="14" fill="#0EA5E9" />
          <circle cx="50" cy="50" r="6" fill="#0F172A" />
          <circle cx="46" cy="46" r="2.5" fill="white" />
        </svg>
      );
    case 'ear':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Telinga">
          <path d="M40 24c18-8 34 6 32 24-2 14-12 18-12 28 0 6-12 10-16 0" fill="#FDBA74" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <path d="M48 38c8-4 14 4 12 14" fill="none" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Jantung">
          <path
            d="M50 80C28 64 16 50 16 36c0-10 8-17 17-17 7 0 13 4 17 10 4-6 10-10 17-10 9 0 17 7 17 17 0 14-12 28-34 44z"
            fill="#FB7185"
            stroke="#E11D48"
            strokeWidth="3"
          />
        </svg>
      );
    case 'stethoscope':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Stetoskop">
          <path d="M30 22v22c0 12 40 12 40 0V22" fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 53v16c0 10 18 10 18 0v-6" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <circle cx="68" cy="60" r="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
        </svg>
      );
    case 'flag_id':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Bendera Merah Putih">
          <rect x="20" y="20" width="6" height="64" rx="3" fill="#64748B" />
          <rect x="26" y="24" width="56" height="18" fill="#EF4444" />
          <rect x="26" y="42" width="56" height="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        </svg>
      );
    case 'star':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gambar Bintang">
          <defs>
            <linearGradient id="starGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <path
            d="M50 14l10.8 22 24.2 3.5-17.5 17 4.1 24.1L50 69.2 28.4 80.6l4.1-24.1L15 39.5 39.2 36z"
            fill="url(#starGrad)"
            stroke="#D97706"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function Shape2DVisual({ shapeKey, className = 'w-20 h-20' }: { shapeKey: string; className?: string }) {
  switch (shapeKey) {
    case 'square':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="18" y="18" width="64" height="64" rx="10" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" />
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="10" y="28" width="80" height="44" rx="8" fill="#34D399" stroke="#059669" strokeWidth="4" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="50,16 86,82 14,82" fill="#FB923C" stroke="#EA580C" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="50,12 86,50 50,88 14,50" fill="#A78BFA" stroke="#7C3AED" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'circle':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="34" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" />
        </svg>
      );
  }
}

export function Shape3DVisual({ shapeKey, className = 'w-20 h-20' }: { shapeKey: string; className?: string }) {
  switch (shapeKey) {
    case 'cube':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="50,16 82,32 50,48 18,32" fill="#7DD3FC" />
          <polygon points="18,32 50,48 50,84 18,68" fill="#38BDF8" />
          <polygon points="82,32 50,48 50,84 82,68" fill="#0284C7" />
        </svg>
      );
    case 'sphere':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="sphere3d" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="100%" stopColor="#059669" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="34" fill="url(#sphere3d)" />
        </svg>
      );
    case 'cylinder':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="24" y="28" width="52" height="46" fill="#A78BFA" />
          <ellipse cx="50" cy="74" rx="26" ry="10" fill="#7C3AED" />
          <ellipse cx="50" cy="28" rx="26" ry="10" fill="#DDD6FE" />
        </svg>
      );
    case 'cone':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="50,14 80,74 20,74" fill="#FB923C" />
          <ellipse cx="50" cy="74" rx="30" ry="10" fill="#EA580C" />
        </svg>
      );
  }
}

export function FractionPieVisual({
  numerator,
  denominator,
  size = 136,
}: {
  numerator: number;
  denominator: number;
  size?: number;
}) {
  const cx = 50;
  const cy = 50;
  const r = 40;
  const slices = Array.from({ length: denominator }, (_, i) => {
    const startAngle = (i * 2 * Math.PI) / denominator - Math.PI / 2;
    const endAngle = ((i + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const filled = i < numerator;
    return (
      <path
        key={i}
        d={d}
        fill={filled ? '#FB923C' : '#F1F5F9'}
        stroke="#FFFFFF"
        strokeWidth="3"
      />
    );
  });

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-sm" aria-hidden="true">
      <circle cx="50" cy="50" r="42" fill="#E2E8F0" />
      {slices}
    </svg>
  );
}

export function GameCardArt({ artKind }: { artKind: string }) {
  switch (artKind) {
    case 'abc-blocks':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <rect x="14" y="24" width="34" height="34" rx="8" fill="#38BDF8" />
          <text x="31" y="48" textAnchor="middle" fill="white" fontSize="22" fontWeight="700" fontFamily="Fredoka">A</text>
          <rect x="44" y="14" width="34" height="34" rx="8" fill="#FACC15" />
          <text x="61" y="38" textAnchor="middle" fill="#78350F" fontSize="22" fontWeight="700" fontFamily="Fredoka">B</text>
          <rect x="70" y="32" width="34" height="34" rx="8" fill="#34D399" />
          <text x="87" y="56" textAnchor="middle" fill="white" fontSize="22" fontWeight="700" fontFamily="Fredoka">C</text>
        </svg>
      );
    case 'letter-hunt':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <circle cx="32" cy="36" r="18" fill="#A78BFA" />
          <text x="32" y="43" textAnchor="middle" fill="white" fontSize="20" fontWeight="700" fontFamily="Fredoka">B</text>
          <circle cx="78" cy="28" r="15" fill="#38BDF8" />
          <text x="78" y="34" textAnchor="middle" fill="white" fontSize="17" fontWeight="700" fontFamily="Fredoka">S</text>
          <circle cx="66" cy="62" r="16" fill="#FB923C" />
          <text x="66" y="68" textAnchor="middle" fill="white" fontSize="18" fontWeight="700" fontFamily="Fredoka">M</text>
        </svg>
      );
    case 'picture-cat':
      return <PictureIllustration pictureKey="cat" className="w-24 h-24 mx-auto" />;
    case 'word-tiles':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          {['K', 'A', 'T', 'A'].map((ch, i) => (
            <g key={ch + i}>
              <rect x={12 + i * 25} y={28 + (i % 2 === 0 ? 0 : 8)} width="22" height="28" rx="6" fill={i % 2 === 0 ? '#A78BFA' : '#38BDF8'} />
              <text x={23 + i * 25} y={47 + (i % 2 === 0 ? 0 : 8)} textAnchor="middle" fill="white" fontSize="16" fontWeight="700" fontFamily="Fredoka">{ch}</text>
            </g>
          ))}
        </svg>
      );
    case 'syllable-book':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <rect x="18" y="24" width="38" height="36" rx="8" fill="#FACC15" />
          <text x="37" y="47" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="700" fontFamily="Fredoka">BA</text>
          <rect x="64" y="24" width="38" height="36" rx="8" fill="#34D399" />
          <text x="83" y="47" textAnchor="middle" fill="white" fontSize="16" fontWeight="700" fontFamily="Fredoka">JU</text>
          <path d="M56 42h8" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'story-island':
      return <PictureIllustration pictureKey="book" className="w-24 h-24 mx-auto" />;
    case 'sentence-bridge':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <rect x="12" y="26" width="96" height="14" rx="7" fill="#BAE6FD" />
          <rect x="12" y="48" width="54" height="14" rx="7" fill="#34D399" />
          <rect x="72" y="48" width="36" height="14" rx="7" fill="#FACC15" />
        </svg>
      );
    case 'word-puzzle':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <circle cx="60" cy="45" r="28" fill="#FB923C" />
          <text x="60" y="55" textAnchor="middle" fill="white" fontSize="30" fontWeight="700" fontFamily="Fredoka">?</text>
        </svg>
      );
    case 'number-123':
    case 'number-hunt':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <circle cx="30" cy="46" r="18" fill="#38BDF8" />
          <text x="30" y="53" textAnchor="middle" fill="white" fontSize="22" fontWeight="700" fontFamily="Fredoka">1</text>
          <circle cx="60" cy="36" r="18" fill="#FB923C" />
          <text x="60" y="43" textAnchor="middle" fill="white" fontSize="22" fontWeight="700" fontFamily="Fredoka">5</text>
          <circle cx="90" cy="48" r="18" fill="#34D399" />
          <text x="90" y="55" textAnchor="middle" fill="white" fontSize="22" fontWeight="700" fontFamily="Fredoka">9</text>
        </svg>
      );
    case 'count-apples':
      return (
        <div className="flex items-center justify-center gap-2 h-24">
          <ToyApple3D size={42} />
          <ToyApple3D size={42} />
          <ToyApple3D size={42} />
        </div>
      );
    case 'math-plus':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <rect x="34" y="18" width="52" height="52" rx="16" fill="#FACC15" />
          <path d="M60 30v28M46 44h28" stroke="#78350F" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'math-minus':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <rect x="34" y="18" width="52" height="52" rx="16" fill="#A78BFA" />
          <path d="M46 44h28" stroke="white" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'math-multiply':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <rect x="34" y="18" width="52" height="52" rx="16" fill="#38BDF8" />
          <path d="M48 32l24 24M72 32L48 56" stroke="white" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'math-divide':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <rect x="34" y="18" width="52" height="52" rx="16" fill="#34D399" />
          <path d="M46 44h28" stroke="white" strokeWidth="6" strokeLinecap="round" />
          <circle cx="60" cy="31" r="4.5" fill="white" />
          <circle cx="60" cy="57" r="4.5" fill="white" />
        </svg>
      );
    case 'shapes-2d':
      return (
        <div className="flex items-center justify-center gap-2 h-24">
          <Shape2DVisual shapeKey="triangle" className="w-14 h-14" />
          <Shape2DVisual shapeKey="circle" className="w-14 h-14" />
        </div>
      );
    case 'shapes-3d':
      return (
        <div className="flex items-center justify-center gap-2 h-24">
          <Shape3DVisual shapeKey="cube" className="w-14 h-14" />
          <Shape3DVisual shapeKey="cone" className="w-14 h-14" />
        </div>
      );
    case 'fraction-pie':
      return (
        <div className="flex items-center justify-center h-24">
          <FractionPieVisual numerator={3} denominator={4} size={80} />
        </div>
      );
    case 'pattern-train':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <circle cx="24" cy="45" r="14" fill="#38BDF8" />
          <text x="24" y="50" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">2</text>
          <circle cx="60" cy="45" r="14" fill="#34D399" />
          <text x="60" y="50" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">4</text>
          <circle cx="96" cy="45" r="14" fill="#FB923C" />
          <text x="96" y="50" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">6</text>
        </svg>
      );
    case 'nature-leaf':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <path d="M60 16c20 4 32 20 26 42-16 14-36 14-52 0C28 36 40 20 60 16z" fill="#34D399" stroke="#059669" strokeWidth="3" />
          <path d="M60 22v50M60 40l14-8M60 54l-14-8" stroke="#ECFDF5" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'space-planet':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <circle cx="60" cy="45" r="24" fill="#A78BFA" />
          <ellipse cx="60" cy="45" rx="44" ry="12" transform="rotate(-18 60 45)" fill="none" stroke="#FACC15" strokeWidth="6" />
          <circle cx="24" cy="22" r="4" fill="#FDE047" />
          <circle cx="96" cy="26" r="3" fill="#BAE6FD" />
        </svg>
      );
    case 'profession-kit':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <rect x="26" y="28" width="68" height="44" rx="12" fill="#38BDF8" />
          <rect x="46" y="18" width="28" height="14" rx="6" fill="none" stroke="#0284C7" strokeWidth="5" />
          <path d="M60 40v20M50 50h20" stroke="white" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'health-heart':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <path
            d="M60 76C38 60 24 46 24 31c0-10 8-17 17-17 7 0 14 4 19 10 5-6 12-10 19-10 9 0 17 7 17 17 0 15-14 29-36 45z"
            fill="#FB7185"
            stroke="#E11D48"
            strokeWidth="3"
          />
          <path d="M40 30c3-4 7-5 10-4" stroke="white" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'culture-island':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-24" aria-hidden="true">
          <ellipse cx="60" cy="66" rx="44" ry="12" fill="#34D399" />
          <polygon points="36,56 60,24 84,56" fill="#FB923C" />
          <rect x="44" y="54" width="32" height="14" rx="3" fill="#FEF3C7" />
          <rect x="55" y="58" width="10" height="10" rx="2" fill="#0284C7" />
        </svg>
      );
    case 'math-trophy':
    default:
      return <PictureIllustration pictureKey="star" className="w-24 h-24 mx-auto" />;
  }
}
