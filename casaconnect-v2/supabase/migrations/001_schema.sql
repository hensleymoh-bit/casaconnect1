-- ============================================================
-- CasaConnect Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── PROFILES ───────────────────────────────────────────────
CREATE TABLE profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name     TEXT NOT NULL,
  phone         TEXT,
  whatsapp      TEXT,
  email         TEXT,
  city          TEXT,
  role          TEXT DEFAULT 'tenant' CHECK (role IN ('tenant','landlord','agent')),
  is_verified   BOOLEAN DEFAULT FALSE,
  avatar_url    TEXT,
  rating        NUMERIC(3,2) DEFAULT 0,
  review_count  INT DEFAULT 0,
  plan          TEXT DEFAULT 'basic' CHECK (plan IN ('basic','pro','agency')),
  plan_expires  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─── LISTINGS ───────────────────────────────────────────────
CREATE TABLE listings (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id      UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  description   TEXT,
  city          TEXT NOT NULL,
  neighborhood  TEXT,
  address       TEXT,
  price         INT NOT NULL,
  deposit       INT,
  type          TEXT CHECK (type IN ('Appartement','Studio','Villa','Duplex','Chambre','Maison')),
  mode          TEXT DEFAULT 'rent' CHECK (mode IN ('rent','buy')),
  beds          INT DEFAULT 1,
  baths         INT DEFAULT 1,
  sqm           INT,
  furnished     BOOLEAN DEFAULT FALSE,
  is_verified   BOOLEAN DEFAULT FALSE,
  is_featured   BOOLEAN DEFAULT FALSE,
  is_active     BOOLEAN DEFAULT TRUE,
  views         INT DEFAULT 0,
  amenities     TEXT[] DEFAULT '{}',
  photos        TEXT[] DEFAULT '{}',
  latitude      NUMERIC(10,7),
  longitude     NUMERIC(10,7),
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─── SAVED LISTINGS ─────────────────────────────────────────
CREATE TABLE saved_listings (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID REFERENCES profiles(id) ON DELETE CASCADE,
  listing_id    UUID REFERENCES listings(id) ON DELETE CASCADE,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, listing_id)
);

-- ─── MESSAGES ───────────────────────────────────────────────
CREATE TABLE conversations (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id    UUID REFERENCES listings(id) ON DELETE SET NULL,
  tenant_id     UUID REFERENCES profiles(id) ON DELETE CASCADE,
  owner_id      UUID REFERENCES profiles(id) ON DELETE CASCADE,
  last_message  TEXT,
  last_at       TIMESTAMPTZ DEFAULT NOW(),
  unread_tenant INT DEFAULT 0,
  unread_owner  INT DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE messages (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id       UUID REFERENCES profiles(id) ON DELETE CASCADE,
  body            TEXT NOT NULL,
  read            BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── REVIEWS ────────────────────────────────────────────────
CREATE TABLE reviews (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reviewer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  agent_id    UUID REFERENCES profiles(id) ON DELETE CASCADE,
  listing_id  UUID REFERENCES listings(id) ON DELETE SET NULL,
  rating      INT CHECK (rating BETWEEN 1 AND 5),
  comment     TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(reviewer_id, listing_id)
);

-- ─── PAYMENTS ───────────────────────────────────────────────
CREATE TABLE payments (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES profiles(id) ON DELETE CASCADE,
  listing_id      UUID REFERENCES listings(id) ON DELETE SET NULL,
  amount          INT NOT NULL,
  currency        TEXT DEFAULT 'XAF',
  plan            TEXT,
  payment_method  TEXT CHECK (payment_method IN ('mtn_momo','orange_money','card')),
  status          TEXT DEFAULT 'pending' CHECK (status IN ('pending','success','failed','refunded')),
  provider_ref    TEXT,
  phone_number    TEXT,
  metadata        JSONB DEFAULT '{}',
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── NOTIFICATIONS ──────────────────────────────────────────
CREATE TABLE notifications (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type        TEXT,
  title       TEXT,
  body        TEXT,
  data        JSONB DEFAULT '{}',
  read        BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── VIEWS TRACKING ─────────────────────────────────────────
CREATE TABLE listing_views (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id  UUID REFERENCES listings(id) ON DELETE CASCADE,
  viewer_id   UUID REFERENCES profiles(id) ON DELETE SET NULL,
  ip_hash     TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings          ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_listings    ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations     ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages          ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews           ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments          ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications     ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Public profiles are viewable" ON profiles FOR SELECT USING (TRUE);
CREATE POLICY "Users update own profile"     ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users insert own profile"     ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Listings
CREATE POLICY "Active listings are public"   ON listings FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Owners manage own listings"   ON listings FOR ALL USING (auth.uid() = owner_id);

-- Saved listings
CREATE POLICY "Users manage own saved"       ON saved_listings FOR ALL USING (auth.uid() = user_id);

-- Conversations
CREATE POLICY "Participants view convo"      ON conversations FOR SELECT USING (auth.uid() = tenant_id OR auth.uid() = owner_id);
CREATE POLICY "Tenants create convo"         ON conversations FOR INSERT WITH CHECK (auth.uid() = tenant_id);
CREATE POLICY "Participants update convo"    ON conversations FOR UPDATE USING (auth.uid() = tenant_id OR auth.uid() = owner_id);

-- Messages
CREATE POLICY "Participants view messages"   ON messages FOR SELECT USING (
  EXISTS (SELECT 1 FROM conversations c WHERE c.id = conversation_id AND (c.tenant_id = auth.uid() OR c.owner_id = auth.uid()))
);
CREATE POLICY "Auth users send messages"     ON messages FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- Reviews
CREATE POLICY "Reviews are public"           ON reviews FOR SELECT USING (TRUE);
CREATE POLICY "Users write own reviews"      ON reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- Payments
CREATE POLICY "Users view own payments"      ON payments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users create payments"        ON payments FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Notifications
CREATE POLICY "Users view own notifs"        ON notifications FOR ALL USING (auth.uid() = user_id);

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', 'Utilisateur'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Update listing updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER listings_updated_at
  BEFORE UPDATE ON listings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER payments_updated_at
  BEFORE UPDATE ON payments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Update agent rating on new review
CREATE OR REPLACE FUNCTION update_agent_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE profiles
  SET rating = (SELECT AVG(rating) FROM reviews WHERE agent_id = NEW.agent_id),
      review_count = (SELECT COUNT(*) FROM reviews WHERE agent_id = NEW.agent_id)
  WHERE id = NEW.agent_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_new_review
  AFTER INSERT ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_agent_rating();

-- Increment listing views
CREATE OR REPLACE FUNCTION increment_views(listing_uuid UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE listings SET views = views + 1 WHERE id = listing_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================
-- INDEXES for performance
-- ============================================================
CREATE INDEX idx_listings_city     ON listings(city);
CREATE INDEX idx_listings_type     ON listings(type);
CREATE INDEX idx_listings_mode     ON listings(mode);
CREATE INDEX idx_listings_price    ON listings(price);
CREATE INDEX idx_listings_owner    ON listings(owner_id);
CREATE INDEX idx_listings_active   ON listings(is_active);
CREATE INDEX idx_messages_convo    ON messages(conversation_id);
CREATE INDEX idx_notifs_user       ON notifications(user_id);
CREATE INDEX idx_payments_user     ON payments(user_id);

-- ============================================================
-- SEED DATA (sample listings)
-- ============================================================
-- Note: Insert real data after creating user accounts
-- Example:
-- INSERT INTO listings (owner_id, title, city, neighborhood, price, deposit, type, beds, baths, sqm, furnished, amenities)
-- VALUES ('<your-user-id>', 'Appartement 3P Bastos', 'Yaoundé', 'Bastos', 180000, 360000, 'Appartement', 3, 2, 130, true, ARRAY['Eau','Électricité','Sécurité','Parking']);
