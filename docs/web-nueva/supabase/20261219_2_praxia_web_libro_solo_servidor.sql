-- Aplicada el 19-dic-2026 en Supabase «praxia-generals» (nombre praxia_web_libro_solo_servidor).
-- El Libro solo se registra desde el servidor de la web (llave de servicio en Vercel), nunca con la llave pública:
-- así nadie salta la validación del formulario ni gasta el freno global con envíos directos.
revoke execute on function public.libro_registrar_hoja(jsonb) from anon, authenticated;
revoke execute on function public.libro_marcar_copia(text, uuid) from anon, authenticated;
grant execute on function public.libro_registrar_hoja(jsonb) to service_role;
grant execute on function public.libro_marcar_copia(text, uuid) to service_role;
