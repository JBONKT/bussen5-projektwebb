import { afterEach, describe, expect, it, vi } from 'vitest'
import { bridgeBaseUrl, isBridgeAllowed } from '../src/field/lib/guide'

function stubLocation(protocol: string, hostname: string) {
  vi.stubGlobal('window', {
    location: { protocol, hostname },
  })
}

describe('isBridgeAllowed', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it('blocks public HTTPS hosts such as GitHub Pages', () => {
    stubLocation('https:', 'jbonkt.github.io')
    expect(isBridgeAllowed()).toBe(false)
    expect(bridgeBaseUrl()).toBe('http://jbonkt.github.io:5175')
  })

  it('allows local HTTP field sessions', () => {
    stubLocation('http:', '127.0.0.1')
    expect(isBridgeAllowed()).toBe(true)
  })

  it('allows an explicit HTTPS bridge URL on HTTPS pages', () => {
    stubLocation('https:', 'jbonkt.github.io')
    vi.stubEnv('VITE_BRIDGE_URL', 'https://bridge.example:5175')
    expect(isBridgeAllowed()).toBe(true)
  })
})
