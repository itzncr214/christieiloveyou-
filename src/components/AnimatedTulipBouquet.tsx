import type { CSSProperties } from 'react';

interface AnimatedTulipBouquetProps {
  isBloomed: boolean;
  mood: 'bud' | 'bloomed' | 'hug' | 'forgiven';
  onTapTulip: () => void;
}

function TulipHead({
  uid,
  gradBack,
  gradLeft,
  gradRight,
  gradCenter,
  isOpen,
  openScale = 1,
  wingAngle = 22,
  backAngle = 10,
  isHappy = false,
}: {
  uid: string;
  gradBack: [string, string, string];
  gradLeft: [string, string, string];
  gradRight: [string, string, string];
  gradCenter: [string, string, string];
  isOpen: boolean;
  openScale?: number;
  wingAngle?: number;
  backAngle?: number;
  isHappy?: boolean;
}) {
  const petalTransition: CSSProperties = {
    transition: 'transform 1.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 1s ease',
    transformOrigin: '0px 0px',
  };

  const extra = isHappy ? 5 : 0;

  return (
    <g
      style={{
        transform: `scale(${isOpen ? openScale : 0.88})`,
        transition: 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
        transformOrigin: '0px 0px',
      }}
    >
      <defs>
        <linearGradient id={`${uid}-back`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={gradBack[0]} />
          <stop offset="55%" stopColor={gradBack[1]} />
          <stop offset="100%" stopColor={gradBack[2]} />
        </linearGradient>
        <linearGradient id={`${uid}-left`} x1="0.8" y1="1" x2="0.1" y2="0">
          <stop offset="0%" stopColor={gradLeft[0]} />
          <stop offset="55%" stopColor={gradLeft[1]} />
          <stop offset="100%" stopColor={gradLeft[2]} />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="0.2" y1="1" x2="0.9" y2="0">
          <stop offset="0%" stopColor={gradRight[0]} />
          <stop offset="55%" stopColor={gradRight[1]} />
          <stop offset="100%" stopColor={gradRight[2]} />
        </linearGradient>
        <linearGradient id={`${uid}-center`} x1="0.5" y1="1" x2="0.5" y2="0">
          <stop offset="0%" stopColor={gradCenter[0]} />
          <stop offset="52%" stopColor={gradCenter[1]} />
          <stop offset="100%" stopColor={gradCenter[2]} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="65%" r="55%">
          <stop offset="0%" stopColor="#fff3d6" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ffd7e2" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffd7e2" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft warm inner aura when open */}
      <ellipse
        cx="0"
        cy="-46"
        rx="46"
        ry="42"
        fill={`url(#${uid}-glow)`}
        style={{
          opacity: isOpen ? (isHappy ? 1 : 0.72) : 0,
          transition: 'opacity 1.2s ease',
        }}
      />

      {/* Back left & right inner cup petals */}
      <path
        d="M0 0 C-24 -8 -36 -38 -22 -74 C-15 -92 -4 -95 0 -86 Z"
        fill={`url(#${uid}-back)`}
        style={{
          ...petalTransition,
          transform: `rotate(${isOpen ? -(backAngle + extra) : -2}deg)`,
        }}
      />
      <path
        d="M0 0 C24 -8 36 -38 22 -74 C15 -92 4 -95 0 -86 Z"
        fill={`url(#${uid}-back)`}
        style={{
          ...petalTransition,
          transform: `rotate(${isOpen ? backAngle + extra : 2}deg)`,
        }}
      />

      {/* Golden delicate stamens peeking when bloomed */}
      <g
        style={{
          opacity: isOpen ? 0.92 : 0,
          transform: `translateY(${isOpen ? -4 : 10}px)`,
          transition: 'opacity 1s ease 0.35s, transform 1s ease 0.3s',
        }}
      >
        <path d="M-4 -14 Q-10 -34 -9 -52" stroke="#9e6d3b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <ellipse cx="-9" cy="-54" rx="2.6" ry="4.2" fill="#f3c969" />
        <path d="M0 -14 Q0 -38 0 -58" stroke="#9e6d3b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <ellipse cx="0" cy="-60" rx="2.6" ry="4.4" fill="#f7d77d" />
        <path d="M4 -14 Q10 -34 9 -52" stroke="#9e6d3b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <ellipse cx="9" cy="-54" rx="2.6" ry="4.2" fill="#f3c969" />
      </g>

      {/* Outer left petal */}
      <g
        style={{
          ...petalTransition,
          transform: `rotate(${isOpen ? -(wingAngle + extra) : -4}deg) translate(${isOpen ? -2 : 0}px, 0px)`,
        }}
      >
        <path
          d="M0 2 C-28 0 -46 -28 -36 -68 C-30 -88 -12 -96 -2 -76 C6 -58 8 -26 0 2 Z"
          fill={`url(#${uid}-left)`}
        />
        <path
          d="M-4 -6 C-16 -24 -22 -48 -18 -72"
          stroke="#fff5f7"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M-2 -6 C-9 -26 -11 -50 -8 -68"
          stroke="#8a2c48"
          strokeOpacity="0.14"
          strokeWidth="1"
          fill="none"
        />
      </g>

      {/* Outer right petal */}
      <g
        style={{
          ...petalTransition,
          transform: `rotate(${isOpen ? wingAngle + extra : 4}deg) translate(${isOpen ? 2 : 0}px, 0px)`,
        }}
      >
        <path
          d="M0 2 C28 0 46 -28 36 -68 C30 -88 12 -96 2 -76 C-6 -58 -8 -26 0 2 Z"
          fill={`url(#${uid}-right)`}
        />
        <path
          d="M4 -6 C16 -24 22 -48 18 -72"
          stroke="#fff5f7"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M2 -6 C9 -26 11 -50 8 -68"
          stroke="#8a2c48"
          strokeOpacity="0.14"
          strokeWidth="1"
          fill="none"
        />
      </g>

      {/* Center front cup petal */}
      <g
        style={{
          ...petalTransition,
          transform: `scale(${isOpen ? 1.03 : 0.94}) translateY(${isOpen ? 2 : 0}px)`,
        }}
      >
        <path
          d="M0 4 C-26 2 -32 -32 -20 -68 C-13 -90 -4 -100 0 -98 C4 -100 13 -90 20 -68 C32 -32 26 2 0 4 Z"
          fill={`url(#${uid}-center)`}
        />
        {/* Delicate satin highlights & veins */}
        <path
          d="M0 -2 C0 -32 0 -64 0 -90"
          stroke="#fff7f9"
          strokeOpacity="0.38"
          strokeWidth="1.4"
          fill="none"
        />
        <path
          d="M-3 -6 C-12 -30 -13 -58 -8 -80"
          stroke="#8f2948"
          strokeOpacity="0.14"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M3 -6 C12 -30 13 -58 8 -80"
          stroke="#8f2948"
          strokeOpacity="0.14"
          strokeWidth="1"
          fill="none"
        />
        {/* Tiny sunlit dewdrop highlight */}
        <ellipse
          cx="-10"
          cy="-42"
          rx="3"
          ry="5.5"
          transform="rotate(-14 -10 -42)"
          fill="#ffffff"
          fillOpacity={isOpen ? 0.45 : 0.28}
        />
      </g>

      {/* Calyx / green base holding petals */}
      <path
        d="M-9 2 C-5 10 5 10 9 2 C4 5 -4 5 -9 2 Z"
        fill="#3d654d"
      />
    </g>
  );
}

export function AnimatedTulipBouquet({
  isBloomed,
  mood,
  onTapTulip,
}: AnimatedTulipBouquetProps) {
  const isHug = mood === 'hug';
  const isForgiven = mood === 'forgiven';

  const leftSwayClass = isHug ? 'stem-sway-left-hug' : 'stem-sway-left';
  const rightSwayClass = isHug ? 'stem-sway-right-hug' : 'stem-sway-right';

  return (
    <div className="relative mx-auto flex w-full max-w-[400px] items-center justify-center select-none">
      {/* Radiant halo behind the tulip */}
      <div
        className="animate-glow-breathe pointer-events-none absolute top-[14%] left-1/2 h-64 w-64 rounded-full blur-3xl sm:h-72 sm:w-72"
        style={{
          background: isForgiven
            ? 'radial-gradient(circle, rgba(255,222,196,0.92) 0%, rgba(244,168,190,0.68) 48%, rgba(244,168,190,0) 78%)'
            : 'radial-gradient(circle, rgba(255,232,238,0.95) 0%, rgba(235,152,175,0.52) 52%, rgba(235,152,175,0) 80%)',
        }}
        aria-hidden="true"
      />

      {/* Interactive Tulip Bouquet SVG */}
      <button
        type="button"
        onClick={onTapTulip}
        aria-label={isBloomed ? 'Tulip bouquet for Christie' : 'Tap to bloom the tulip for Christie'}
        className="group relative z-10 w-full cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tulip"
      >
        <svg
          viewBox="0 0 400 430"
          className="h-auto w-full overflow-visible drop-shadow-[0_24px_34px_rgba(148,54,84,0.18)]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="stem-main" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#385c45" />
              <stop offset="50%" stopColor="#5c8469" />
              <stop offset="100%" stopColor="#2f4f3b" />
            </linearGradient>
            <linearGradient id="leaf-left" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#2f523d" />
              <stop offset="55%" stopColor="#588266" />
              <stop offset="100%" stopColor="#7ba186" />
            </linearGradient>
            <linearGradient id="leaf-right" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#2a4a37" />
              <stop offset="60%" stopColor="#4f785d" />
              <stop offset="100%" stopColor="#759b80" />
            </linearGradient>
            <linearGradient id="ribbon-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e8a6b8" />
              <stop offset="50%" stopColor="#c95b7a" />
              <stop offset="100%" stopColor="#a33c5a" />
            </linearGradient>
          </defs>

          {/* Soft ground shadow */}
          <ellipse
            cx="200"
            cy="412"
            rx={isBloomed ? 88 : 56}
            ry="10"
            fill="#9b5c70"
            fillOpacity="0.16"
            style={{ transition: 'rx 1s ease' }}
          />

          {/* LEFT COMPANION TULIP (rises when bloomed) */}
          <g
            style={{
              opacity: isBloomed ? 1 : 0,
              transform: `translateY(${isBloomed ? 0 : 75}px) scale(${isBloomed ? 1 : 0.72})`,
              transformOrigin: '185px 410px',
              transition: 'opacity 1s ease 0.15s, transform 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.12s',
            }}
          >
            <g className={leftSwayClass}>
              <path
                d="M185 410 C172 340 162 270 158 192"
                stroke="url(#stem-main)"
                strokeWidth="7.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Soft inner leaf */}
              <path
                d="M170 330 C130 296 108 248 118 206 C140 232 158 272 172 316 Z"
                fill="url(#leaf-left)"
              />
              <g transform="translate(158, 192)">
                <TulipHead
                  uid="left-tulip"
                  gradBack={['#c96d88', '#eab1c1', '#fdeaf0']}
                  gradLeft={['#d67e98', '#f2bdcb', '#fff3f6']}
                  gradRight={['#c76684', '#e8a8ba', '#fcebf0']}
                  gradCenter={['#de8ca4', '#f7ccd8', '#fff7f9']}
                  isOpen={isBloomed}
                  openScale={0.82}
                  wingAngle={18}
                  backAngle={8}
                  isHappy={isForgiven}
                />
              </g>
            </g>
          </g>

          {/* RIGHT COMPANION TULIP (rises when bloomed) */}
          <g
            style={{
              opacity: isBloomed ? 1 : 0,
              transform: `translateY(${isBloomed ? 0 : 80}px) scale(${isBloomed ? 1 : 0.72})`,
              transformOrigin: '215px 410px',
              transition: 'opacity 1s ease 0.25s, transform 1.25s cubic-bezier(0.22, 1, 0.36, 1) 0.22s',
            }}
          >
            <g className={rightSwayClass}>
              <path
                d="M215 410 C228 338 238 268 244 198"
                stroke="url(#stem-main)"
                strokeWidth="7.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M230 334 C268 302 292 252 280 212 C258 236 240 278 228 320 Z"
                fill="url(#leaf-right)"
              />
              <g transform="translate(244, 198)">
                <TulipHead
                  uid="right-tulip"
                  gradBack={['#c98c7a', '#ebbaa9', '#fef0ea']}
                  gradLeft={['#d99c8b', '#f2c8bc', '#fff4f0']}
                  gradRight={['#c48272', '#e8b3a2', '#fcebe5']}
                  gradCenter={['#df9e8e', '#f7d2c8', '#fff8f5']}
                  isOpen={isBloomed}
                  openScale={0.8}
                  wingAngle={18}
                  backAngle={8}
                  isHappy={isForgiven}
                />
              </g>
            </g>
          </g>

          {/* CENTER HERO TULIP */}
          <g className="stem-sway-center">
            {/* Gentle tap ring around the bud before opening */}
            {!isBloomed && (
              <circle
                cx="200"
                cy="126"
                r="62"
                fill="none"
                stroke="#c95b7a"
                strokeWidth="1.5"
                className="animate-bud-pulse"
              />
            )}

            {/* Main stem */}
            <path
              d="M200 412 C198 336 202 256 200 174"
              stroke="url(#stem-main)"
              strokeWidth="9.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Graceful foreground left leaf */}
            <path
              className="animate-leaf-rustle"
              style={{ transformOrigin: '198px 368px' }}
              d="M198 368 C144 336 108 268 124 202 C148 234 176 286 200 352 Z"
              fill="url(#leaf-left)"
            />
            <path
              d="M196 356 C162 310 138 260 128 216"
              stroke="#9fc2a7"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              fill="none"
            />

            {/* Graceful foreground right leaf */}
            <path
              className="animate-leaf-rustle"
              style={{ transformOrigin: '202px 378px', animationDelay: '0.8s' }}
              d="M202 378 C258 342 292 276 278 214 C254 246 226 296 202 362 Z"
              fill="url(#leaf-right)"
            />
            <path
              d="M204 366 C236 320 262 270 272 228"
              stroke="#9fc2a7"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              fill="none"
            />

            {/* Hero Tulip Head */}
            <g transform="translate(200, 174)">
              <TulipHead
                uid="center-tulip"
                gradBack={['#8f2847', '#c44b6d', '#f5bccb']}
                gradLeft={['#9e2f50', '#d15678', '#fbd2de']}
                gradRight={['#8c2645', '#c84d70', '#f7c5d3']}
                gradCenter={['#b0385a', '#e37191', '#ffe8ef']}
                isOpen={isBloomed}
                openScale={1.18}
                wingAngle={25}
                backAngle={12}
                isHappy={isForgiven}
              />
            </g>
          </g>

          {/* Soft satin ribbon tie wrapping the bouquet once bloomed */}
          <g
            style={{
              opacity: isBloomed ? 1 : 0,
              transform: `scale(${isBloomed ? 1 : 0.7})`,
              transformOrigin: '200px 350px',
              transition: 'opacity 0.9s ease 0.45s, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.4s',
            }}
          >
            {/* Hanging ribbon tails */}
            <path
              d="M196 352 C188 372 178 388 168 400 L177 397 L179 406 C188 390 194 374 200 356 Z"
              fill="#b84a69"
            />
            <path
              d="M204 352 C212 372 222 388 232 400 L223 397 L221 406 C212 390 206 374 200 356 Z"
              fill="#a63f5d"
            />
            {/* Ribbon band */}
            <path
              d="M180 344 Q200 356 220 344 L218 358 Q200 368 182 358 Z"
              fill="url(#ribbon-grad)"
            />
            {/* Bow loops */}
            <path
              d="M196 351 C172 330 156 350 176 364 C184 368 192 360 198 354 Z"
              fill="url(#ribbon-grad)"
            />
            <path
              d="M204 351 C228 330 244 350 224 364 C216 368 208 360 202 354 Z"
              fill="url(#ribbon-grad)"
            />
            {/* Center knot */}
            <ellipse cx="200" cy="353" rx="6.5" ry="5.5" fill="#9c3553" />
          </g>
        </svg>
      </button>
    </div>
  );
}
