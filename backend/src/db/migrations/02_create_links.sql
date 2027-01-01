CREATE TABLE links (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id),
    original_url TEXT NOT NULL,
    platform VARCHAR(50) NOT NULL
        CHECK (platform IN ('instagram', 'facebook', 'whatsapp', 'email', 'other')),
    code VARCHAR(5) UNIQUE NOT NULL,
    starts_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ends_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMPTZ,
    CHECK (ends_at > starts_at AND ends_at <= starts_at + INTERVAL '1 year')
);