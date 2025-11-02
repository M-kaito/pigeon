export interface RenderJob {
  htmlPath: string
  outputImagePath: string
  outputDataPath: string
}

export interface RenderResult {
  imagePath: string
  metadataPath: string
}

export const renderDocument = async (job: RenderJob): Promise<RenderResult> => {
  console.info('[generator] renderDocument queued', job)
  // TODO: integrate Puppeteer and capture DOM bounding boxes
  return {
    imagePath: job.outputImagePath,
    metadataPath: job.outputDataPath,
  }
}
