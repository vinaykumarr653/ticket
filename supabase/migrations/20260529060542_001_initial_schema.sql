/*
  # Initial Schema for AI Enterprise Support Ticket Triage Copilot

  1. New Tables
    - `teams`: Stores support teams
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `created_at` (timestamp)
    
    - `categories`: Ticket categories
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `created_at` (timestamp)
    
    - `tickets`: Main ticket table
      - `id` (uuid, primary key)
      - `ticket_number` (text, unique)
      - `title` (text)
      - `description` (text)
      - `customer_name` (text)
      - `customer_email` (text)
      - `department` (text)
      - `category_id` (uuid, foreign key)
      - `priority` (integer, 1-4)
      - `team_id` (uuid, foreign key)
      - `sla_status` (text)
      - `confidence_score` (integer)
      - `status` (text)
      - `ai_response` (text)
      - `root_cause_summary` (text)
      - `resolution_notes` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
      - `resolved_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Public read access for demo purposes
*/

-- Create teams table
CREATE TABLE IF NOT EXISTS teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create tickets table
CREATE TABLE IF NOT EXISTS tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_number text UNIQUE NOT NULL DEFAULT 'TKT-' || to_char(now(), 'YYYYMMDD') || '-' || lpad(floor(random() * 10000)::text, 4, '0'),
  title text NOT NULL,
  description text,
  customer_name text,
  customer_email text,
  department text,
  category_id uuid REFERENCES categories(id),
  priority integer CHECK (priority >= 1 AND priority <= 4) DEFAULT 3,
  team_id uuid REFERENCES teams(id),
  sla_status text DEFAULT 'within_sla' CHECK (sla_status IN ('within_sla', 'near_breach', 'breached')),
  confidence_score integer CHECK (confidence_score >= 0 AND confidence_score <= 100),
  status text DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved')),
  ai_response text,
  root_cause_summary text,
  resolution_notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  resolved_at timestamptz
);

-- Enable RLS
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (demo mode)
CREATE POLICY "Public read access on teams"
  ON teams FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public write access on teams"
  ON teams FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public read access on categories"
  ON categories FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public write access on categories"
  ON categories FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public read access on tickets"
  ON tickets FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public write access on tickets"
  ON tickets FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);