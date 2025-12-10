export default defineEventHandler(async (event) => {
  const auth0Client = useAuth0(event)

  // Obtenemos el usuario de Auth0 (puede venir null si no hay sesión)
  const {
    iss,
    aud,
    sub,
    iat,
    exp,
    sid,
    ...user
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = await auth0Client.getUser() as any || {}

  // Construimos manualmente la respuesta para filtrar lo que no queremos
  return user
})
