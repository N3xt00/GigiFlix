import { describe, it, expect } from 'vitest'

describe('Supabase RLS migration', () => {
  it('creates profiles table with user_id foreign key', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('create table profiles')
    expect(sql).toContain('user_id')
  })

  it('enables RLS on profiles table', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('alter table profiles enable row level security')
  })

  it('creates favorites table with user_id', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('create table favorites')
    expect(sql).toContain('user_id')
  })

  it('creates watch_history table with user_id', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('create table watch_history')
    expect(sql).toContain('user_id')
  })

  it('creates playback_progress table with user_id', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('create table playback_progress')
    expect(sql).toContain('user_id')
  })

  it('creates user_preferences table with user_id', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('create table user_preferences')
    expect(sql).toContain('user_id')
  })

  it('has RLS policies restricting to auth.uid()', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('auth.uid()')
  })
})
