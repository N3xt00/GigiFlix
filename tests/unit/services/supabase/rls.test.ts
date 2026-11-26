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

  it('has INSERT RLS policy for profiles', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('on profiles for insert')
    expect(sql).toContain('with check (auth.uid() = user_id)')
  })

  it('has INSERT RLS policy for favorites', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('on favorites for insert')
    expect(sql).toContain('with check (auth.uid() = user_id)')
  })

  it('has INSERT RLS policy for watch_history', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('on watch_history for insert')
    expect(sql).toContain('with check (auth.uid() = user_id)')
  })

  it('has INSERT/UPDATE RLS policy for playback_progress', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('on playback_progress for insert')
    expect(sql).toContain('on playback_progress for update')
    expect(sql).toContain('with check (auth.uid() = user_id)')
  })

  it('has DELETE RLS policy for user-owned rows', () => {
    const sql = require('fs')
      .readFileSync('supabase/migrations/001_initial.sql', 'utf8')
      .toLowerCase()
    expect(sql).toContain('for delete')
    expect(sql).toContain('using (auth.uid() = user_id)')
  })
})
