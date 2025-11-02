#!/usr/bin/env node

import { resolve } from 'node:path'

interface GenerateOptions {
  outDir: string
  batchSize: number
}

const defaultOptions: GenerateOptions = {
  outDir: resolve(process.cwd(), 'dataset'),
  batchSize: 10,
}

const run = async (options: GenerateOptions): Promise<void> => {
  console.info('[generator] launching render pipeline', options)
  // TODO: call Puppeteer workflow and annotation converters
}

void run(defaultOptions).catch((error) => {
  console.error('[generator] generation failed', error)
  process.exitCode = 1
})
