// Cloudflare Pages ne sait pas envoyer de mail : la demande est confiée au service « courrier ».
export const onRequest = ({ request, env }) => env.COURRIER.fetch(request);
