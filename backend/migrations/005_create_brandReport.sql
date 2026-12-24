CREATE TABLE IF NOT EXISTS brand_reports (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    brand_id UUID NOT NULL
        REFERENCES brands(id) ON DELETE CASCADE,

    brand_snapshot JSONB NOT NULL,

    research JSONB NOT NULL,

    competitors JSONB NOT NULL DEFAULT '[]'::jsonb,

    analysis JSONB NOT NULL,

    strategy JSONB NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (jsonb_typeof(research) = 'object'),

    CHECK (jsonb_typeof(competitors) = 'array'),

    CHECK (jsonb_typeof(analysis) = 'object'),

    CHECK (jsonb_typeof(strategy) = 'object')
);