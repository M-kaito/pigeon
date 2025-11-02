import type { LayoutCharacterRect, LayoutPageMetadata } from '../types/index.js'

export interface LayoutEngineInput {
  text: string
  fontSize: number
  lineHeight: number
  page: LayoutPageMetadata
}

export interface LayoutEngineResult {
  page: LayoutPageMetadata
  chars: LayoutCharacterRect[]
}

export const computeLayout = (input: LayoutEngineInput): LayoutEngineResult => {
  console.info('[layout-engine] computing layout for page', input.page.page)
  // TODO: 文字単位の矩形計算ロジックを実装
  return { page: input.page, chars: [] }
}
