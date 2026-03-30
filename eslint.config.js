import antfu from '@antfu/eslint-config'

export default antfu({
  pnpm: { catalogs: false },
  ignores: ['README.md', 'dist', 'node_modules'],
})
