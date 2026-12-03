import { parseRedirectRules } from '@/lib/utils/redirects'

describe('parseRedirectRules', () => {
  let warn

  beforeEach(() => {
    warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    warn.mockRestore()
  })

  it('returns an empty list for empty or invalid JSON', () => {
    expect(parseRedirectRules(undefined)).toEqual([])
    expect(parseRedirectRules('')).toEqual([])
    expect(parseRedirectRules('   ')).toEqual([])
    expect(parseRedirectRules('{oops')).toEqual([])
    expect(warn).toHaveBeenCalled()
  })

  it('parses an array of rules and defaults to permanent', () => {
    const rules = parseRedirectRules(
      JSON.stringify([
        { source: '/old', destination: '/new' },
        { source: '/tmp', destination: '/new', permanent: false },
        { source: '/legacy', destination: '/new', status: 302 },
        { source: '/gone', destination: '/new', status: 308 }
      ])
    )

    expect(rules).toEqual([
      { source: '/old', destination: '/new', permanent: true },
      { source: '/tmp', destination: '/new', permanent: false },
      { source: '/legacy', destination: '/new', permanent: false },
      { source: '/gone', destination: '/new', permanent: true }
    ])
  })

  it('parses an object map', () => {
    expect(parseRedirectRules('{"/old":"/new"}')).toEqual([
      { source: '/old', destination: '/new', permanent: true }
    ])
  })

  it('drops unsafe or malformed entries', () => {
    const rules = parseRedirectRules(
      JSON.stringify([
        { source: 'old', destination: '/new' },
        { source: '/a', destination: '//evil.example.com' },
        { source: '/b', destination: 'http://insecure.example.com' },
        { source: '/c', destination: 'https://example.com/ok' },
        { source: '/d' },
        null
      ])
    )

    expect(rules).toEqual([
      { source: '/c', destination: 'https://example.com/ok', permanent: true }
    ])
    expect(warn).toHaveBeenCalled()
  })
})
