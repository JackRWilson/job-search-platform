begin;
create extension if not exists pgtap with schema extensions;
select plan(10);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'user-a@example.com'),
  ('00000000-0000-0000-0000-00000000000b', 'user-b@example.com');

select is(
  (select count(*) from public.profiles
   where user_id in ('00000000-0000-0000-0000-00000000000a',
                     '00000000-0000-0000-0000-00000000000b')),
  2::bigint,
  'a profile row is created automatically for each new user'
);

-- ---- act as user A ----
set local role authenticated;
select set_config('request.jwt.claims',
  '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}', true);

select lives_ok(
  $$ insert into public.applications (job_title, company_name)
     values ('Data Engineer', 'Acme') $$,
  'user A can create an application'
);

select is(
  (select count(*) from public.application_status_history
   where new_status_key = 'interested' and previous_status_key is null),
  1::bigint,
  'creating an application logs its initial status'
);

update public.applications set status_key = 'applied';

select is(
  (select count(*) from public.application_status_history),
  2::bigint,
  'changing the status logs a second history row'
);

select throws_ok(
  $$ insert into public.application_status_history
       (application_id, user_id, new_status_key)
     select application_id, user_id, 'rejected' from public.applications $$,
  '42501', null,
  'users cannot write history rows directly'
);

-- ---- act as user B ----
select set_config('request.jwt.claims',
  '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}', true);

select is(
  (select count(*) from public.applications), 0::bigint,
  'user B cannot see user A applications'
);

select is(
  (select count(*) from public.application_status_history), 0::bigint,
  'user B cannot see user A history'
);

update public.applications set notes = 'hacked';
delete from public.applications;

select throws_ok(
  $$ insert into public.applications (user_id, job_title, company_name)
     values ('00000000-0000-0000-0000-00000000000a', 'x', 'y') $$,
  '42501', null,
  'user B cannot insert a row owned by user A'
);

-- ---- back to superuser to verify nothing changed ----
reset role;

select is(
  (select notes from public.applications where company_name = 'Acme'),
  null,
  'user B update did not touch user A row'
);

select is(
  (select count(*) from public.applications), 1::bigint,
  'user B delete did not remove user A row'
);

select * from finish();
rollback;