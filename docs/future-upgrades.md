# Future Upgrades: Why Supabase Postgres

## Why Supabase Postgres is recommended

Supabase is a strong next step for this project because it provides:
- Managed Postgres (reliable relational data model)
- Auth support for owner/staff dashboards
- Row-level security for safer multi-user workflows
- Storage support for gallery image workflows
- Good developer experience with TypeScript-friendly tooling

## Features that justify adding Supabase

1. **Contact form persistence**
   - Save every inquiry to a `contact_requests` table.
2. **Appointment request management**
   - Track status (`new`, `contacted`, `booked`, `closed`) in `appointment_requests`.
3. **Testimonials CMS**
   - Let staff publish/hide testimonials from an admin UI.
4. **Staff profile management**
   - Update bios, photos, and specialties without code edits.
5. **Gallery management**
   - Store metadata in Postgres and images in Supabase Storage.
6. **Promotions/announcements**
   - Schedule and publish seasonal promotions dynamically.

## How current architecture supports the upgrade

The v1 architecture already separates concerns:
- Content model and display components are isolated.
- The contact form already posts to an API route.
- Reusable cards/grids can swap from static arrays to DB queries.

### Suggested migration approach

1. Keep existing `site-content.ts` for default fallback copy.
2. Add Supabase client utilities in a `src/lib/supabase/` folder.
3. Replace selected static sections with server-side data fetching.
4. Add minimal admin auth and CRUD pages incrementally.
5. Keep pages working even if DB is unavailable (graceful fallback).

This path preserves local simplicity while enabling production-grade growth.
