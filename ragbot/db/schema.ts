import { pgTable, uuid, text, boolean, timestamp, integer, jsonb } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  // Primary key
  userId: uuid('user_id').primaryKey().defaultRandom(),

  // Auth fields (sync with Supabase Auth)
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').default(false).notNull(),
  phoneE164: text('phone_e164'),
  authProvider: text('auth_provider'), // 'password' | 'google' | 'github' | 'apple'
  providerUid: text('provider_uid'),
  mfaEnabled: boolean('mfa_enabled').default(false).notNull(),
  disabled: boolean('disabled').default(false).notNull(),

  // Profile
  username: text('username').unique(),
  firstName: text('first_name'),
  lastName: text('last_name'),
  avatarUrl: text('avatar_url'),
  timezone: text('timezone'),
  locale: text('locale').default('en-US'),
  profileCompletedPct: integer('profile_completed_pct').default(0),

  // Address
  addressCity: text('address_city'),
  addressState: text('address_state'),
  addressCountry: text('address_country'),

  // Subscription
  role: text('role').default('user').notNull(), // 'user' | 'admin' | 'moderator'
  planTier: text('plan_tier').default('free').notNull(), // 'free' | 'pro' | 'enterprise'
  planRenewsAt: timestamp('plan_renews_at', { withTimezone: true }),

  // Social/Engagement
  postsCount: integer('posts_count').default(0).notNull(),
  followersCount: integer('followers_count').default(0).notNull(),
  followingCount: integer('following_count').default(0).notNull(),
  referralCode: text('referral_code'),
  marketingOptIn: boolean('marketing_opt_in').default(false).notNull(),

  // Feature flags (JSON)
  featureFlags: jsonb('feature_flags_json').$type<{
    new_dashboard: boolean;
    beta_editor: boolean;
    ab_test_group: boolean;
    priority_support: boolean;
    referrals_enabled: boolean;
    experiment_bucket: 'A' | 'B' | 'C';
  }>(),

  // Security/Compliance
  lastIp: text('last_ip'),
  gdprConsentAt: timestamp('gdpr_consent_at', { withTimezone: true }),

  // Timestamps
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  lastLoginAt: timestamp('last_login_at', { withTimezone: true }),
  deletedAt: timestamp('deleted_at', { withTimezone: true }), // soft delete
});

// Type exports for TypeScript
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
