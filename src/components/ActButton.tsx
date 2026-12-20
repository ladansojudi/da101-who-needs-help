import type { ButtonHTMLAttributes } from 'react';
import { useStore } from '../app/store';

/** A button that sends a command to the store. data-act keeps the command visible for tests. */
export function ActButton({ act, onClick, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { act: string }) {
  const { run } = useStore();
  return <button type="button" data-act={act} onClick={(e) => { run(act); onClick?.(e); }} {...props} />;
}
