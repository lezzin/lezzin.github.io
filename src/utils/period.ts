import type { ExperienceRole } from '../types/experience'

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

/** Converte 'Mmm AAAA' em um número de meses; 'Atual' vira Infinity */
function toMonthIndex(value: string): number {
  if (value === 'Atual') return Infinity
  const [month, year] = value.split(' ')
  return Number(year) * 12 + MONTHS.indexOf(month!)
}

export interface PeriodSegment {
  start: string
  end: string
}

/**
 * Agrupa os cargos (do mais recente para o mais antigo) em períodos contínuos na empresa.
 * Uma promoção começa no mesmo mês ou no mês seguinte ao fim do cargo anterior; um intervalo
 * maior significa que a pessoa saiu e voltou.
 * Retorna os períodos do mais antigo para o mais recente e os índices dos cargos de retorno.
 */
export function groupRolePeriods(roles: ExperienceRole[]) {
  const segments: PeriodSegment[] = []
  const returnedRoles = new Set<number>()

  for (let i = roles.length - 1; i >= 0; i--) {
    const [start, end] = roles[i]!.period.split(' – ') as [string, string]
    const last = segments[segments.length - 1]

    if (last && toMonthIndex(start) - toMonthIndex(last.end) <= 1) {
      last.end = end
    } else {
      if (last) returnedRoles.add(i)
      segments.push({ start, end })
    }
  }

  return { segments, returnedRoles }
}
