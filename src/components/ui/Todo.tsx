import { ui } from '../../data/content';
import styles from './Todo.module.css';

/**
 * Repère « À compléter » : visible en développement uniquement,
 * pour signaler une donnée manquante sans jamais l'inventer.
 */
export function Todo({ note }: { note?: string }) {
  if (!import.meta.env.DEV) return null;
  return (
    <p className={styles.todo} role="note">
      <strong>{ui.todo}</strong>
      {note ? ` — ${note}` : null}
    </p>
  );
}
