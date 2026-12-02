import { describe, expect, it } from 'vitest'
import { TOKEN, parseDecls } from './source'

describe('parseDecls', () => {
  it('joins a value Prettier wrapped, as it writes the depth shadows, and keeps the note', () => {
    const body = [
      '  /* Depth */',
      '  --shadow-x:',
      '    inset 0 3px 6px rgb(var(--shadow-rgb) / calc(0.55 * var(--depth))),',
      '    0 1px 0 rgb(255 255 255 / min(1, calc(0.04 * var(--depth)))); /* pressed in: a panel */',
      '  --after: 1px;',
    ].join('\n')
    expect(parseDecls(body)).toEqual([
      {
        name: 'shadow-x',
        value:
          'inset 0 3px 6px rgb(var(--shadow-rgb) / calc(0.55 * var(--depth))), 0 1px 0 rgb(255 255 255 / min(1, calc(0.04 * var(--depth))))',
        note: 'pressed in: a panel',
        group: 'Depth',
      },
      { name: 'after', value: '1px', note: undefined, group: 'Depth' },
    ])
  })

  it('drops a comment on a wrapped line, a `;` inside it too, from the value', () => {
    const body = ['  --x:', '    a 1px, /* the top; not the end */', '    b 2px;', '  --y: 2px;'].join('\n')
    const [x, y] = parseDecls(body)
    expect(x).toMatchObject({ name: 'x', value: 'a 1px, b 2px', note: undefined })
    expect(y).toMatchObject({ name: 'y', value: '2px' })
  })

  it('reads a `;` inside a string on one line', () => {
    expect(parseDecls(`  --font: 'a;b', serif; /* note */`)).toEqual([
      { name: 'font', value: `'a;b', serif`, note: 'note', group: 'Other' },
    ])
  })

  it('skips a declaration inside a block comment, wrapped or not', () => {
    const body = ['  /*', '  --old:', '    1px;', '  --older: 2px;', '  */', '  --new: 3px;'].join('\n')
    expect(parseDecls(body).map((d) => d.name)).toEqual(['new'])
  })

  it('refuses a declaration that never ends', () => {
    expect(() => parseDecls('  --x:\n    1px,\n    2px')).toThrow(/never ends/)
  })

  it('reads the real tokens.css shadows whole', () => {
    const well = TOKEN.get('shadow-well')!
    expect(well.kind).toBe('shadow')
    expect(well.light).not.toMatch(/\n|\/\*/)
    expect(well.light.split('),').length).toBe(4)
    expect(well.note).toMatch(/pressed in/)
    expect(TOKEN.get('shadow-heading-count')!.light).toMatch(/^inset 0 1px 0 rgb\(255 255 255/)
  })
})
