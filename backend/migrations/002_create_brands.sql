CREATE TABLE brands (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,

    name VARCHAR(150) NOT NULL,

    industry VARCHAR(100) NOT NULL,

    website TEXT,

    description TEXT,

    target_audience TEXT,

    tone VARCHAR(100) DEFAULT 'Professional',

    marketing_goals JSONB DEFAULT '[]'::jsonb,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()
);