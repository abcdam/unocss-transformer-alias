import type { UserConfig } from '@unocss/core'
import type { Theme } from '@unocss/preset-wind3'
import { presetAttributify } from '@unocss/preset-attributify'
import { presetWind3 } from '@unocss/preset-wind3'
import transformerAlias from 'unocss-transformer-alias'

export default {
  shortcuts: [
    ['btn', 'text-white font-bold py-2 px-4 rounded cursor-pointer'],
    [/^btn-(.+)$/, ([,d]) => `bg-${d}-500 hover:bg-${d}-700 btn`],
  ],
  presets: [
    presetWind3(),
    presetAttributify(),
  ],
  transformers: [
    transformerAlias(),
  ],
} satisfies UserConfig<Theme>
