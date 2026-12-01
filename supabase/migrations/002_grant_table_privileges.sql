-- Grant table privileges to authenticated and service_role roles
-- Required for RLS policies to work: RLS filters rows, but GRANT is needed
-- to allow access to the table in the first place.

-- profiles
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

-- favorites
GRANT SELECT, INSERT, DELETE ON public.favorites TO authenticated;
GRANT ALL ON public.favorites TO service_role;

-- watch_history
GRANT SELECT, INSERT, DELETE ON public.watch_history TO authenticated;
GRANT ALL ON public.watch_history TO service_role;

-- playback_progress
GRANT SELECT, INSERT, UPDATE, DELETE ON public.playback_progress TO authenticated;
GRANT ALL ON public.playback_progress TO service_role;

-- user_preferences
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_preferences TO authenticated;
GRANT ALL ON public.user_preferences TO service_role;

-- Grant sequence usage (for id columns if any use sequences)
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;
