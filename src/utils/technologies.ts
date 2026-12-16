/** Espaço inquebrável antes do "·": ao quebrar a linha, o ponto nunca abre a linha seguinte */
export function inlineList(items: string[]): string {
  return items.join('\u00a0· ')
}
