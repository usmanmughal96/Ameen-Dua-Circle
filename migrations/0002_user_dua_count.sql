ALTER TABLE ameen_users ADD COLUMN dua_count INTEGER NOT NULL DEFAULT 0;
UPDATE ameen_users
SET dua_count = (
  SELECT COUNT(*) FROM ameen_activity
  WHERE ameen_activity.user_id = ameen_users.id
    AND ameen_activity.activity_type = 'dua_prepared'
);