import { useEffect, useRef, useState } from 'react';
import { Btn } from '../../../lib/plot/ui';
import { playTones, toneTime } from './tone';

/** A button that plays tones, and says so: on a silent phone nothing would seem to happen. */
export function PlayTones({ hz, children }: { hz: number[]; children: string }) {
  const [on, setOn] = useState(false), timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const play = () => { playTones(hz); setOn(true); clearTimeout(timer.current); timer.current = window.setTimeout(() => setOn(false), Math.max(2500, toneTime(hz))); };
  return <><Btn primary onClick={play}>{children}</Btn><span role="status">{on && 'מנגן. לא שומעים? בדקו שהמכשיר לא על שקט.'}</span></>;
}
