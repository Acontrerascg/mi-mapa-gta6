-- Ejecutar una vez en Supabase → SQL Editor, después de supabase.sql.
-- Permite que cada persona borre SU cuenta. La copia de rosa_progress se borra con ella (on delete cascade).
create or replace function public.borrar_mi_cuenta() returns void
language plpgsql security definer set search_path = '' as $$
begin
 if auth.uid() is null then raise exception 'sin sesion' using errcode = '42501'; end if;
 delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.borrar_mi_cuenta() from public, anon;
grant execute on function public.borrar_mi_cuenta() to authenticated;
