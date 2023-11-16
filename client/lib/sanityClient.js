import sanityClient from '@sanity/client'

export const client = sanityClient({
  projectId: '6pcp9wya',
  dataset: 'production',
  apiVersion: 'v1',
  token:
    'REMOVED',
  useCdn: false,
})
