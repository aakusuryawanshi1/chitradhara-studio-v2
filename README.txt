CHITRADHARA V2 - CONNECTED PREVIEW

Files:
- index.html: customer booking website
- admin.html: private admin dashboard
- supabase-config.js: browser-safe Supabase URL + publishable key

LOCAL TEST:
Keep all three files in the same folder and run with VS Code Live Server.
Customer page: index.html
Admin page: admin.html

ADMIN LOGIN:
Use the email/password created in Supabase Authentication and registered in public.admin_users.

IMPORTANT:
- Never add a Supabase secret/service_role key to browser files.
- Customer booking inserts require public booking_enquiries INSERT policy.
- Admin actions rely on the admin_users RLS membership and the policies already created.
- The booking form saves an enquiry to Supabase, then opens WhatsApp. Customer must press Send in WhatsApp.
- This package is a development preview. Before production, add anti-spam/rate limiting/CAPTCHA, collect a real customer phone field, review policies and test on mobile.
