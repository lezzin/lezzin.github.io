import type { ExperienceRole } from '../types/experience'

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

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
 * Recebe os cargos do mais recente para o mais antigo. Um cargo que começa até um mês depois
 * do fim do anterior continua o mesmo período; um intervalo maior marca saída e retorno.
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
