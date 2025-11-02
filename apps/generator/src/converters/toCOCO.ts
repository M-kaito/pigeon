export interface BoundingBox {
  x: number
  y: number
  width: number
  height: number
}

export interface CharacterAnnotation extends BoundingBox {
  char: string
  page: number
}

export interface CocoAnnotation {
  images: Array<{ id: number; file_name: string }>
  annotations: Array<{
    id: number
    image_id: number
    category_id: number
    bbox: [number, number, number, number]
    segmentation: number[]
  }>
  categories: Array<{ id: number; name: string }>
}

export const toCoco = (chars: CharacterAnnotation[]): CocoAnnotation => {
  console.info('[generator] converting annotations to COCO, count:', chars.length)
  // TODO: actual COCO schema mapping
  return {
    images: [],
    annotations: [],
    categories: [{ id: 1, name: 'glyph' }],
  }
}
