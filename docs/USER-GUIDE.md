# UDSAV Techsoft Website: User Guide

This guide explains how visitors use the website and how your team manages it.

## 1. The website

| Page | What it is for |
|---|---|
| Home | Introduction to the company and its services |
| About Us | Mission, vision, values and approach |
| Services | IT Staffing & Recruitment, SAP Managed Services, IT Consulting, Engagement Models |
| Industries | Industries served |
| Technology | Technology expertise |
| Careers | Current job openings |
| Contact Us | Address, map and enquiry form |
| Request a Consultation | Business enquiry form |
| Submit Your Resume | Candidate form (linked from Careers and the footer) |
| Privacy Policy, Terms & Conditions | Linked in the footer. Currently **drafts** awaiting legal review |

On phones and smaller screens, tap **Menu** to see the pages.

## 2. What visitors can do

### Send a business enquiry
1. Open **Request a Consultation** or **Contact Us**.
2. Fill in the form and choose a service.
   For IT Staffing, Permanent Recruitment, Contract Staffing and Resource Augmentation,
   the form also asks for the number of resources needed.
3. Click the submit button. A thank-you message confirms that it was received.

### Apply for a job
1. Open **Careers** and click **Apply Now** next to a job.
2. Fill in the form and attach a resume. It must be a **PDF of 5 MB or less**.
3. Tick the consent box and click **Submit My Resume**.

To send a resume without choosing a job, open **Submit Your Resume**.

## 3. Admin panel

> **Important:** the website does **not send email notifications**. Sign in regularly to
> check for new enquiries and applications.

### Sign in
1. Go to your website address followed by `/admin/login`.
2. Enter the admin username and password, which are shared with you privately.
3. Click **Sign in**.

When you finish, click **Sign out**, especially on a shared computer.

If you forget the password, ask your website developer to reset it. There is no
"forgot password" link.

### Overview
Shows the number of new enquiries, new applications and published job openings.
Click a box to open that list.

### Job openings

| To do this | Steps |
|---|---|
| Add a job | **Job openings → Add job**, fill in every field, then **Save job** |
| Show it on the website | Tick **Published** before saving, or click **Publish** in the list |
| Hide it | Click **Unpublish** |
| Change it | Click **Edit**, make changes, then **Save job** |
| Delete it | Click **Edit**, then **Delete**, and confirm |

A job that is not published is not visible to visitors. When no jobs are published, the
Careers page shows "No current openings. Submit your resume."

Deleting a job keeps the applications already received for it.

### Enquiries
1. Open **Enquiries**.
2. Use **All**, **New**, **In progress** or **Closed** to filter the list.
3. Click a name to see the full enquiry. Click the email address to write a reply in
   your own email program.
4. Choose a **Status** and click **Update**.

### Applications
1. Open **Applications**.
2. Use **All**, **New**, **Reviewed**, **Shortlisted** or **Rejected** to filter the list.
3. Click **Download** to save a resume, or click a name to see all details.
4. Choose a **Status** and click **Update**.

Changing a status does not notify the candidate or the enquirer.

Each list shows 25 records per page. Use **Previous** and **Next** to move between pages.

### Deleting records
Open an enquiry or application and click **Delete**. Deleting an application also deletes
its resume file. **Deletion cannot be undone from the admin panel.** Download anything you
are required to keep first.

## 4. Keeping candidate data safe
- Share the admin password only with people who need it, and send it privately.
- There is one shared admin login, so the website cannot show who made a change.
  When someone with access leaves, have the password changed.
- Resumes contain personal information. Store downloaded copies securely and delete them
  when they are no longer needed.
- Uploaded files are **not scanned for viruses**. Keep antivirus protection up to date and
  be cautious when opening resumes.
- If someone asks for their data to be deleted, delete the record here and any copies you
  saved elsewhere.

## 5. Common questions

**A visitor sees "Too many submissions".**
To limit spam, each internet connection can send 5 enquiries per hour and make 5 resume
attempts per hour. People on the same office network may share this limit. Wait an hour.

**I see "Too many attempts" when signing in.**
Sign-in allows 10 attempts in 15 minutes. Wait 15 minutes.

**Forms, Careers or the admin panel have stopped working.**
On Supabase's Free plan, the database can be paused after a period of low activity.
Ask the account owner or developer to restore it from the Supabase dashboard.

**How do I change page text, photos or contact details?**
These cannot be changed from the admin panel. Ask your developer.
Only job openings, and the status or deletion of submissions, are managed there.
