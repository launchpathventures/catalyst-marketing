# Activity Module

Implements the Activities and Notifications system described in `modules/activity/ACTIVITY.md`.

## Public API

Import everything from the module entrypoint:

```ts
import {
  ActivityFeed,
  ActivityItem,
  NotificationBell,
  NotificationPanel,
  useActivities,
  useNotifications,
  activityServer,
  notificationServer,
  ActivityType,
} from "@/modules/activity"
```

## Notes

- Client hooks/components use the browser Supabase client directly via module services.
- Supabase assets live under `modules/activity/supabase/`.

## Realtime Broadcast Example (Header Notifications)

The app header notifications include a Supabase Realtime broadcast demo in
`components/shared/user-notifications.tsx`.

- Subscribes to the public channel `app.public` and a private channel `auth.{userId}`
- Listens for `broadcast` events with `event: "activity.notification"`
- Shows toast messages when a public/private broadcast is received
- Requires Supabase to be configured and `NEXT_PUBLIC_SUPABASE_REALTIME_ENABLED=true`

### Adding More Channels (Prompt)

If you want more realtime channels, follow this pattern:

1. Pick a channel name and event (e.g. `app.project.{id}`, `event: "project.updated"`).
2. Subscribe with `client.channel(name).on("broadcast", { event }, handler).subscribe()`.
3. Broadcast from UI actions with `channel.send({ type: "broadcast", event, payload })`.
4. Add a toast or state update in the handler to surface the update.

### Cleanup (Removing the Sample Subscriptions)

To remove the demo broadcast example:

1. Remove the realtime subscription effect and broadcast helpers in
   `components/shared/user-notifications.tsx`.
2. Replace the dropdown actions with a single "Add activity" action if desired.
3. Remove the realtime env flag from `lib/config.ts` and `.env.example`, and delete
   `isSupabaseRealtimeEnabled()`/`getSupabaseRealtimeConfig()` from `lib/supabase/config.ts`
   if nothing else uses them.

## Cleanup (Removing the Activity Module)

If you need to remove the Activities module and page:

1. Delete `modules/activity/` to remove the module implementation.
2. Remove the Activities page at `app/(app)/app/activities/page.tsx`.
3. Remove the Activities nav item from `lib/navigation.ts`.
4. Remove any references to `ActivityItem`, `useActivities`, or `createActivityService` in app pages/components.
5. Drop `activities` and `activity_assignments` tables (and migrations) from your Supabase project if they are no longer needed.
