import { createRouter } from '@tanstack/react-router'
import { routeTree } from './_routes'

export function getRouter() {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultNotFoundComponent: () => <p>Not found</p>
  })

  return router
}
