CREATE TABLE competitors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    brand_id UUID NOT NULL
        REFERENCES brands(id) ON DELETE CASCADE,

    name VARCHAR(150) NOT NULL,

    website TEXT,

    description TEXT,

    source VARCHAR(20) DEFAULT 'manual'
        CHECK (source IN ('manual', 'ai')),

    created_at TIMESTAMPTZ DEFAULT NOW(),

    UNIQUE (brand_id, name)
);