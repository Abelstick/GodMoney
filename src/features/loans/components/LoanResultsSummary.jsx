import { useMemo } from 'react'
import { formatCurrency } from '@/lib/formatters'
import { LOAN_TYPE, summarizeLoans } from '@/lib/loanStatus'
import styles from './LoanResultsSummary.module.css'

/**
 * Totales de la lista visible (tras pestaña, filtro de estado y búsqueda):
 * responde "¿cuánto me debe todavía <persona>?" para cada búsqueda.
 */
export function LoanResultsSummary({ loans, type, search }) {
  const totals = useMemo(() => summarizeLoans(loans), [loans])
  const isLent = type === LOAN_TYPE.LENT
  const term = search.trim()

  const title = term
    ? `Resultados para “${term}”`
    : isLent ? 'Préstamos que hiciste' : 'Préstamos que recibiste'

  return (
    <section className={styles.panel} aria-label="Resumen de resultados">
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <span className={styles.meta}>
          {totals.count} {totals.count === 1 ? 'préstamo' : 'préstamos'}
          {' · '}{totals.pendingCount} {totals.pendingCount === 1 ? 'pendiente' : 'pendientes'}
          {' · '}{totals.paidCount} {totals.paidCount === 1 ? 'pagado' : 'pagados'}
        </span>
      </div>
      <dl className={styles.figures}>
        <div className={styles.figure}>
          <dt>{isLent ? 'Te falta cobrar' : 'Te falta pagar'}</dt>
          <dd className={isLent ? styles.positive : styles.negative}>{formatCurrency(totals.pending)}</dd>
        </div>
        <div className={styles.figure}>
          <dt>{isLent ? 'Ya cobrado' : 'Ya pagado'}</dt>
          <dd>{formatCurrency(totals.paid)}</dd>
        </div>
        <div className={styles.figure}>
          <dt>{isLent ? 'Total prestado' : 'Total recibido'}</dt>
          <dd>{formatCurrency(totals.original)}</dd>
        </div>
      </dl>
    </section>
  )
}
