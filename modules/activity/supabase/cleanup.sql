-- CATALYST - Activity Module Cleanup

-- Drop assignments and notifications first due to foreign key dependency
DROP TABLE IF EXISTS public.activity_assignments;
DROP TABLE IF EXISTS public.notifications;
DROP TABLE IF EXISTS public.activities;
