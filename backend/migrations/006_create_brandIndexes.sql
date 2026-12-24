CREATE INDEX IF NOT EXISTS idx_brand_reports_history
ON brand_reports(brand_id, created_at DESC);