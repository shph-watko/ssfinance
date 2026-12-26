-- Add a release-wide target flag without changing existing role-target rows.
ALTER TABLE developer_releases
  ADD COLUMN all_roles INTEGER NOT NULL DEFAULT 0 CHECK (all_roles IN (0, 1));
