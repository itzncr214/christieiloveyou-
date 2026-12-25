import { useState } from 'react';
import { Heart } from 'lucide-react';
import { AnimatedTulipBouquet } from './components/AnimatedTulipBouquet';
import { FloatingPetals } from './components/FloatingPetals';

type Stage = 'bud' | 'bloomed' | 'hug' | 'forgiven';

export function App() {
  const [stage, setStage] = useState<Stage>('bud');
  const [petalBurstKey, setPetalBurstKey] = useState(0);

  const isBloomed = stage !== 'bud';

  const triggerPetals = () => {
    setPetalBurstKey((prev) => prev + 1);
  };

  const handleBloom = () => {
    if (stage === 'bud') {
      setStage('bloomed');
    }
    triggerPetals();
  };

  const handleHug = () => {
    setStage('hug');
    triggerPetals();
  };

  const handleForgive = () => {
    setStage('forgiven');
    triggerPetals();
  };

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-10">
      <FloatingPetals burstKey={petalBurstKey} />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Quiet Recipient Title */}
        <p className="font-display text-xl italic tracking-wide text-tulip-deep/80">
          For Christie
        </p>

        {/* Living Animated Tulip Centerpiece */}
        <div className="mt-1 w-full max-w-[330px] sm:max-w-[370px]">
          <AnimatedTulipBouquet
            isBloomed={isBloomed}
            mood={stage}
            onTapTulip={handleBloom}
          />
        </div>

        {/* Stage 1: Closed Bud Invitation */}
        {stage === 'bud' && (
          <div className="animate-note-enter mt-2 max-w-md">
            <h1 className="font-display text-balance text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
              I&rsquo;m so sorry I made you cry, <em className="font-normal italic text-tulip">baby.</em>
            </h1>
            <p className="mt-3 text-base text-ink-soft">
              Tap the tulip to open it for you, janu.
            </p>
          </div>
        )}

        {/* Stage 2: Bloomed Bouquet & Short Heartfelt Apology */}
        {stage === 'bloomed' && (
          <div className="animate-note-enter mt-2 max-w-md">
            <h1 className="font-display text-balance text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
              You never deserved <em className="font-normal italic text-tulip">tears</em> from me, baby.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Janu, I hate that I hurt you today. Your smile means everything
              to me, and I&rsquo;m truly sorry. I&rsquo;ll be softer, listen better,
              and bring you real tulips the next time I see you, baby.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={handleForgive}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-tulip px-8 text-sm font-medium text-white shadow-[0_10px_24px_rgba(184,59,94,0.28)] whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-tulip-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tulip"
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                I forgive you
              </button>

              <button
                type="button"
                onClick={handleHug}
                className="inline-flex h-12 items-center rounded-full border border-tulip/30 bg-white/65 px-7 text-sm font-medium text-ink backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tulip"
              >
                Need a hug first
              </button>
            </div>
          </div>
        )}

        {/* Stage 3: Side Tulips Lean In Like a Hug */}
        {stage === 'hug' && (
          <div className="animate-note-enter mt-2 max-w-md">
            <h1 className="font-display text-balance text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
              Sending you the <em className="font-normal italic text-tulip">warmest</em> hug, janu.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Take all the time you need, baby. Even the tulips leaned in
              closer for you. I&rsquo;m right here whenever you&rsquo;re ready, janu.
            </p>

            <div className="mt-8 flex items-center justify-center">
              <button
                type="button"
                onClick={handleForgive}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-tulip px-8 text-sm font-medium text-white shadow-[0_10px_24px_rgba(184,59,94,0.28)] whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-tulip-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tulip"
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                Okay, I forgive you
              </button>
            </div>
          </div>
        )}

        {/* Stage 4: Warm Forgiven Celebration */}
        {stage === 'forgiven' && (
          <div className="animate-note-enter mt-2 max-w-md">
            <h1 className="font-display text-balance text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
              Thank you for smiling back, <em className="font-normal italic text-tulip">baby.</em>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              I promise to take better care of your heart, janu. Real tulips
              and your favorite treat are waiting for you very soon.
            </p>

            <p className="font-display mt-7 text-2xl italic text-tulip-deep">
              Always yours, baby.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
