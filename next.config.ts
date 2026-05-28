import type { NextConfig } from 'next'

const config: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'weverse.io' },
      { protocol: 'https', hostname: 'pbs.twimg.com' }
    ]
  }
}

export default config