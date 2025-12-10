import { defineEventHandler, getRequestURL, createError } from 'h3'
import routes from './api-routes.json'

export default defineEventHandler(async (event) => {
  const url = getRequestURL(event)

  // 1. FILTRO: Si no es una llamada a /api, ignoramos este middleware
  if (!url.pathname.startsWith('/api')) {
    return
  }

  // 2. NORMALIZACIÓN
  const internalPath = url.pathname.replace(/^\/api/, '')

  // 3. BUSQUEDA
  const requiredRoles = routes as Record<string, string[]>

  const matchingRouteKey = Object.keys(requiredRoles).find(routeKey =>
    internalPath.startsWith(routeKey)
  )

  // Si la ruta no está en el JSON, es pública
  if (!matchingRouteKey) {
    return
  }

  // =========================================================
  // ZONA SEGURA
  // =========================================================

  const auth0Client = useAuth0(event)
  const session = await auth0Client.getSession()

  // 4. VERIFICAR SESIÓN (Authentication)
  // Esto garantiza que el usuario esté "loggeado"
  if (!session) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized - Token faltante o inválido'
    })
  }

  // Obtenemos qué roles pide la ruta (Ej: ["all"] o ["admin"])
  const allowedRoles = requiredRoles[matchingRouteKey]

  // NUEVA LÓGICA: CHEQUEO DE "ALL"
  // Si la ruta permite "all" y ya pasamos el check de sesión (paso 4),
  // entonces el usuario tiene permiso. Retornamos para dejar pasar.
  if (allowedRoles.includes('all')) {
    return
  }

  // 5. VERIFICAR ROLES ESPECÍFICOS (Authorization)
  // Solo llegamos aquí si NO era "all", por lo que validamos roles estrictos
  const user = await auth0Client.getUser()
  const userRoles = (user?.user_roles || []) as string[]

  const hasAccess = allowedRoles.some(role => userRoles.includes(role))

  if (!hasAccess) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden - No tienes los permisos necesarios'
    })
  }
})
