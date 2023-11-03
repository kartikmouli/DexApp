import sanityClient from '@sanity/client'

export const client = sanityClient({
  projectId: 'nw03is8d',
  dataset: 'production',
  apiVersion: 'v1',
  token:
    'REMOVED',
  useCdn: false,
})
