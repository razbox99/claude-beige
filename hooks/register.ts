import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Light beige, always in light mode, so Claude never looks like another chat app.
const { theme, problems } = makeColors({
  label: 'Beige',
  only: 'light',
  roles: { accent: '#8a5a2b', danger: '#b3392f', success: '#4e7d3a', warning: '#a86f14', pro: '#6d4f94' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f6efe1',
        'surface-1': '#f9f3e8',
        'surface-2': '#fcf8f0',
        'surface-3': '#fcf8f0',
        'text-primary': '#2b241b',
        'text-secondary': '#54493a',
        'text-muted': '#6b5f4e',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme, backdrop: { color: '#f6efe1' } }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
