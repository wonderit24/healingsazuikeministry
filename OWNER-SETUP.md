# HEAM website owner setup

The public site is hosted from the `main` branch of `wonderit24/healingsazuikeministry`. Vercel deploys the repository root; leave the Build Command blank. `vercel.json` serves the static pages and the server functions in `api/`.

## Enquiry forms

Contact, speaking and partnership forms submit to `/api/enquiry`. To deliver submissions to Healings, add these Vercel environment variables in Production and Preview:

- `RESEND_API_KEY`: private Resend API key. Keep it in Vercel; never commit it.
- `HEAM_CONTACT_EMAIL`: `healingseazuike@gmail.com`.
- `HEAM_FROM_EMAIL`: sender address on a domain verified in Resend.

Until the email service is connected, the forms offer the public email and official Linktree as fallbacks.

## Newsletter

Newsletter subscriptions submit to `/api/newsletter`. Set `RESEND_API_KEY` and `RESEND_AUDIENCE_ID` in Vercel. Visitors can request removal from the list by emailing `healingseazuike@gmail.com`; process these requests in the Resend audience before sending updates.

## MENTORSHIP responder access

The Mentorship page currently offers direct email and Linktree contact because the supplied Google Forms responder URL returns `401 Unauthorized`. The `/edit` URL is for form owners. In Google Forms, enable responder access for the intended applicants, then open the responder link in a signed-out browser to confirm it works before sharing it. Replace `mentorshipFormUrl` in `content/site.json` with that confirmed public `/viewform` link. The site cannot change Google account permissions. Do not ask applicants to send sensitive personal information by ordinary email.

The contact and invitation forms require `RESEND_API_KEY`, `HEAM_CONTACT_EMAIL`, and `HEAM_FROM_EMAIL` to deliver enquiries. Until those are configured in Vercel, the forms cannot submit online; the public email and Linktree remain available as fallbacks.

## Streams bookshop

The book catalogue at `content/books.json` uses product-specific Selar links and covers from the public Streams store where a matching title is listed. Add or update a title-specific `purchaseUrl` and cover only after confirming the product in the store. Books marked “Coming soon” remain unavailable for purchase until the store listing is published.

## Secure content editing

The site includes a Decap CMS editor at `/admin/`, but the owner must connect it to an authenticated Decap Turbo site before editors can sign in:

1. Create a Decap Turbo site and connect `wonderit24/healingsazuikeministry` on the `main` branch.
2. Allow `https://healingsazuikeministry.vercel.app/admin/` and assign access only to named editors.
3. Replace `SET_AFTER_OWNER_SETUP` in `admin/config.yml` with the Turbo site ID, then commit and push the change.
4. Sign in at `/admin/`. CMS changes are committed to GitHub and published through Vercel deployments.

Do not put GitHub tokens, OAuth secrets or service keys in public files. Keep repository backups enabled and review edits before publishing.

## Materials still needed

- Book cover files, final publication descriptions and direct product links for titles sold online. Current shop links open the general Streams Selar store.
- Approved articles, video and podcast links, and media appearance details.
- Confirmed event dates, venues, registration links and approved photographs or highlights.
- Testimonial text, attributions and permission to publish.
- Downloadable resources and any final profile edits.

Books and written resources are listed under Streams Enterprises. Shape Space, Streams Bible Toons and Teens Memo are listed under Utterance Studio. Faith and Fire Conference is published as a TANM programme; Teens Camp Meeting, Fire in His Bones and School Convergence are HEAM conferences.
