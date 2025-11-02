import type { CharacterAnnotation } from './toCOCO.js'

export interface YoloAnnotation {
  classId: number
  centerX: number
  centerY: number
  width: number
  height: number
}

export const toYolo = (chars: CharacterAnnotation[], imageWidth: number, imageHeight: number): YoloAnnotation[] => {
  console.info('[generator] converting annotations to YOLO, count:', chars.length)
  // TODO: actual YOLO schema mapping
  return chars.map(() => ({
    classId: 0,
    centerX: 0,
    centerY: 0,
    width: 0,
    height: 0,
  }))
}
