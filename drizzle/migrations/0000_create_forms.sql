CREATE TABLE public.booking_requests (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, phone text NOT NULL, address text NOT NULL, service text, created_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.contact_messages (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), first_name text NOT NULL, last_name text NOT NULL, email text NOT NULL, phone text, city text NOT NULL, message text, created_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;