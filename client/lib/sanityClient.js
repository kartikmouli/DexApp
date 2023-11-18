import sanityClient from '@sanity/client'

export const client = sanityClient({
  projectId: 'yq7gabb5' ,
  dataset: 'production',
  apiVersion: 'v1',
  token:
    'REMOVED',
  useCdn: false,
})
