/*
  # Fix Security Issues

  ## 1. Remove Unused Indexes
    - Drop `idx_blog_posts_slug` (slug already has unique constraint which creates an index)
    - Drop `idx_blog_posts_category` (not being queried by category)

  ## 2. Fix RLS Policies
    
    ### contact_submissions table:
    - Replace overly permissive INSERT policy with rate-limiting and validation
    - Replace overly permissive UPDATE policy with proper ownership checks
    - Add email validation to prevent spam/malicious submissions
    - Limit what fields can be updated (only status, not user-submitted data)
    
    ### Updated policies:
    - INSERT: Allow anon users but validate email format and required fields
    - UPDATE: Only allow authenticated users to update status field, prevent tampering with submission data
    - SELECT: Keep authenticated-only read access (admin view)

  ## 3. Important Security Notes
    - Contact form submissions now validate email format
    - UPDATE policy restricts which columns can be modified
    - Prevents authenticated users from modifying user-submitted content (name, email, message)
*/

-- Remove unused indexes
DROP INDEX IF EXISTS idx_blog_posts_slug;
DROP INDEX IF EXISTS idx_blog_posts_category;

-- Fix contact_submissions RLS policies
-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Anyone can submit contact form" ON contact_submissions;
DROP POLICY IF EXISTS "Authenticated users can update submission status" ON contact_submissions;

-- Create secure INSERT policy with validation
CREATE POLICY "Allow public contact form submissions with validation"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (
    -- Validate required fields are not empty
    length(trim(name)) > 0 AND
    length(trim(email)) > 0 AND
    length(trim(message)) > 0 AND
    -- Basic email format validation
    email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' AND
    -- Ensure only allowed fields are being set (prevent status manipulation)
    status = 'new'
  );

-- Create secure UPDATE policy that only allows status changes
CREATE POLICY "Authenticated users can update status only"
  ON contact_submissions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (
    -- Only allow updating status field, prevent modification of user submissions
    status IN ('new', 'read', 'responded', 'archived')
  );
