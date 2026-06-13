-- HYDRONOVA DATABASE SCHEMA
-- PostgreSQL 15+ with PostGIS
-- Run this in Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- USERS
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20),
  name VARCHAR(255),
  preferred_lang VARCHAR(5) DEFAULT 'bn',
  mode VARCHAR(10) DEFAULT 'citizen',
  district VARCHAR(100),
  upazila VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- FLOOD RISK SCORES
CREATE TABLE IF NOT EXISTS flood_risk_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  district VARCHAR(100),
  lat DECIMAL(10,8),
  lng DECIMAL(11,8),
  score SMALLINT CHECK (score BETWEEN 0 AND 100),
  level VARCHAR(20),
  confidence SMALLINT,
  trend VARCHAR(10),
  explanation_en TEXT,
  explanation_bn TEXT,
  rain_6h_mm DECIMAL(6,2),
  humidity_pct SMALLINT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_risk_district ON flood_risk_scores (district, created_at DESC);

-- COMMUNITY REPORTS
CREATE TABLE IF NOT EXISTS community_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(50),
  lat DECIMAL(10,8),
  lng DECIMAL(11,8),
  district VARCHAR(100),
  upazila VARCHAR(100),
  description_en TEXT,
  description_bn TEXT,
  photos TEXT[] DEFAULT '{}',
  reporter_id UUID REFERENCES users(id),
  is_anonymous BOOLEAN DEFAULT TRUE,
  verification_status VARCHAR(20) DEFAULT 'pending',
  upvotes INTEGER DEFAULT 0,
  satellite_confirmed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_reports_district ON community_reports (district, created_at DESC);

-- FAMILY CIRCLES
CREATE TABLE IF NOT EXISTS family_circles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(200) DEFAULT 'My Family',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS family_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  circle_id UUID REFERENCES family_circles(id) ON DELETE CASCADE,
  name VARCHAR(255),
  phone VARCHAR(20),
  lat DECIMAL(10,8),
  lng DECIMAL(11,8),
  district VARCHAR(100),
  status VARCHAR(20) DEFAULT 'unknown',
  last_seen_at TIMESTAMPTZ,
  added_at TIMESTAMPTZ DEFAULT NOW()
);

-- FLOOD SHELTERS
CREATE TABLE IF NOT EXISTS flood_shelters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_en VARCHAR(300),
  name_bn VARCHAR(300),
  type VARCHAR(50),
  lat DECIMAL(10,8),
  lng DECIMAL(11,8),
  district VARCHAR(100),
  upazila VARCHAR(100),
  capacity INTEGER,
  current_occupancy INTEGER DEFAULT 0,
  contact_phone VARCHAR(20),
  is_open BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- FLOOD ALERTS
CREATE TABLE IF NOT EXISTS flood_alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  severity VARCHAR(20),
  title_en VARCHAR(500),
  title_bn VARCHAR(500),
  message_en TEXT,
  message_bn TEXT,
  affected_areas TEXT[] DEFAULT '{}',
  issued_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE
);

-- CHAT MESSAGES (FloodGPT)
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  role VARCHAR(10) CHECK (role IN ('user','assistant')),
  content TEXT,
  language VARCHAR(5) DEFAULT 'bn',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- SEED: Sample shelters
INSERT INTO flood_shelters (name_en, name_bn, type, lat, lng, district, upazila, capacity, is_open) VALUES
  ('Sylhet Government School', 'সিলেট সরকারি স্কুল', 'school', 24.899, 91.871, 'Sylhet', 'Sadar', 850, true),
  ('Sunamganj Cyclone Center', 'সুনামগঞ্জ ঘূর্ণিঝড় কেন্দ্র', 'cyclone_center', 24.878, 91.399, 'Sunamganj', 'Sadar', 1200, true),
  ('Netrokona Flood Shelter', 'নেত্রকোণা বন্যা আশ্রয়', 'cyclone_center', 24.870, 90.727, 'Netrokona', 'Sadar', 900, true),
  ('Jaintapur Community Center', 'জৈন্তাপুর কমিউনিটি সেন্টার', 'community_center', 24.921, 92.104, 'Sylhet', 'Jaintapur', 600, true),
  ('Dhaka Rescue Center', 'ঢাকা উদ্ধার কেন্দ্র', 'community_center', 23.818, 90.410, 'Dhaka', 'Sadar', 2000, false)
ON CONFLICT DO NOTHING;

-- SEED: Active alert
INSERT INTO flood_alerts (severity, title_en, title_bn, message_en, message_bn, affected_areas, expires_at)
VALUES (
  'moderate',
  'Moderate Flood Watch — Sylhet Division',
  'মাঝারি বন্যা সতর্কতা — সিলেট বিভাগ',
  'Water level rising in Surma river. Flooding expected in low-lying areas within 6 hours.',
  'সুরমা নদীর পানি বাড়ছে। আগামী ৬ ঘণ্টার মধ্যে নিচু এলাকায় বন্যার সম্ভাবনা।',
  ARRAY['Sylhet','Sunamganj','Habiganj'],
  NOW() + INTERVAL '12 hours'
) ON CONFLICT DO NOTHING;
