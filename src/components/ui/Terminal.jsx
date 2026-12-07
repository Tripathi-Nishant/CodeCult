import { useEffect, useRef, useState } from 'react';
import { terminalLines } from '../../data/content';
import { useMotionOK } from '../../hooks/useMotionOK';

const TYPE = 42;
const HOLD = 1500;
const ERASE = 16;

/** Cycling fake terminal that types a command, prints its output, then clears. */
export function Terminal() {
  const ok = useMotionOK();
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [showOut, setShowOut] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (!ok) return;
    const line = terminalLines[idx];
    let i = 0;
    let erasing = false;

    const tick = () => {
      if (!erasing) {
        if (i < line.cmd.length) {
          i += 1;
          setTyped(line.cmd.slice(0, i));
          timer.current = setTimeout(tick, TYPE + Math.random() * 38);
        } else {
          setShowOut(true);
          timer.current = setTimeout(() => {
            erasing = true;
            tick();
          }, HOLD);
        }
        return;
      }
      if (i > 0) {
        i -= 1;
        setTyped(line.cmd.slice(0, i));
        timer.current = setTimeout(tick, ERASE);
      } else {
        setShowOut(false);
        setIdx((v) => (v + 1) % terminalLines.length);
      }
    };

    setShowOut(false);
    timer.current = setTimeout(tick, 260);
    return () => clearTimeout(timer.current);
  }, [idx, ok]);

  const line = terminalLines[idx];

  return (
    <div className="grad-border w-full max-w-xl rounded-2xl border border-line bg-ink-2/80 shadow-[0_28px_80px_-40px_rgba(0,0,0,1)] backdrop-blur-sm">
      <div className="flex items-center gap-2 border-b border-line/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="mono-label ml-2 text-mist/70">codecult — zsh</span>
      </div>

      <div
        className="min-h-[7.5rem] px-4 py-4 font-mono text-[0.78rem] leading-relaxed sm:text-[0.82rem]"
        aria-live="off"
      >
        {ok ? (
          <>
            <p className="flex flex-wrap items-baseline gap-x-2 break-all">
              <span className="text-cyan">➜</span>
              <span className="text-amber/80">~/codecult</span>
              <span className="text-chalk">
                {typed}
                <span className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-px animate-blink bg-amber align-middle" />
              </span>
            </p>
            {showOut && (
              <p className="mt-2 pl-4 text-mist">
                <span className="text-cyan/70">{'» '}</span>
                {line.out}
              </p>
            )}
          </>
        ) : (
          <ul className="space-y-2">
            {terminalLines.slice(0, 3).map((l) => (
              <li key={l.cmd}>
                <span className="text-cyan">➜</span>{' '}
                <span className="text-chalk">{l.cmd}</span>
                <span className="block pl-4 text-mist">{l.out}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
