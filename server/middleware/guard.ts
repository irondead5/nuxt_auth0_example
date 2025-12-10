import routes from './routes.json'

export default defineEventHandler(async (event) => {
  const url = getRequestURL(event)

  // CONFIGURACIÓN: Define tus rutas y los roles permitidos
  const routePermissions: Record<string, string[]> = routes as Record<string, string[]>

  // DETECCIÓN: Buscamos coincidencia de ruta
  const matchingRoute = Object.keys(routePermissions)
    .find(route => url.pathname.startsWith(route))

  // Si no hay regla, es pública.
  if (!matchingRoute) {
    return
  }

  // AUTENTICACIÓN: Verificar sesión (Login)
  const auth0Client = useAuth0(event)
  const session = await auth0Client.getSession()

  // Si no hay sesión, redirect al login
  if (!session) {
    return sendRedirect(event, '/auth/login?returnTo=' + url.pathname)
  }

  // =========================================================
  // LOGICA "ALL": Usuarios logueados generales
  // =========================================================

  // Obtenemos qué roles pide esta ruta
  const requiredRoles = routePermissions[matchingRoute]

  // Si la lista de roles permitidos incluye "all", y ya sabemos que
  // tiene sesión (porque pasó el if anterior), permitimos el acceso.
  if (requiredRoles.includes('all')) {
    return
  }

  // =========================================================
  // AUTORIZACIÓN ESTRICTA: Roles específicos
  // =========================================================

  // Solo pedimos los datos del usuario si la ruta NO es "all"
  const user = await auth0Client.getUser()

  // Extraemos roles
  const userRoles = (user?.user_roles || []) as string[]

  // Verificamos coincidencia
  const hasAccess = requiredRoles.some(rolRequerido => userRoles.includes(rolRequerido))

  if (!hasAccess) {
    // Si falla, redirect al Home o a una página de error
    return sendRedirect(event, '/')
  }
})
