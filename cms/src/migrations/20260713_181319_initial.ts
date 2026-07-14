import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text NOT NULL,
  	\`internal_image_name\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  const mediaInfo = (await db.run(sql`PRAGMA table_info(\`media\`);`)) as {
    results?: Array<{ name?: string }>
  }
  const mediaColumns = new Set(mediaInfo.results?.map((column) => column.name))
  if (!mediaColumns.has('internal_image_name')) {
    await db.run(sql`ALTER TABLE \`media\` ADD COLUMN \`internal_image_name\` text;`)
  }
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	\`media_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  const siteSettingsInfo = (await db.run(sql`PRAGMA table_info(\`site_settings\`);`)) as {
    results?: Array<{ name?: string }>
  }
  const siteSettingsColumns = new Set(siteSettingsInfo.results?.map((column) => column.name))
  if (siteSettingsColumns.size > 0 && !siteSettingsColumns.has('header_website_logo_id')) {
    await db.run(sql`ALTER TABLE \`site_settings\` RENAME TO \`site_settings_legacy_20260713\`;`)
  }
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`header_website_logo_id\` integer,
  	\`header_home_menu_label\` text,
  	\`header_about_us_menu_label\` text,
  	\`header_our_expertise_menu_label\` text,
  	\`header_our_services_menu_label\` text,
  	\`header_healthcare_strategy_and_transformation_menu_label\` text,
  	\`header_clinical_governance_and_quality_menu_label\` text,
  	\`header_nursing_and_workforce_development_menu_label\` text,
  	\`header_innovation_and_design_thinking_menu_label\` text,
  	\`header_education_and_training_menu_label\` text,
  	\`header_contact_us_menu_label\` text,
  	\`header_primary_contact_button_label\` text,
  	\`mobile_panel_panel_heading\` text,
  	\`mobile_panel_contact_heading\` text,
  	\`mobile_panel_phone_display_text\` text,
  	\`mobile_panel_email_address\` text,
  	\`mobile_panel_location_description\` text,
  	\`mobile_panel_quick_links_heading\` text,
  	\`mobile_panel_follow_us_heading\` text,
  	\`footer_footer_logo_id\` integer,
  	\`footer_footer_tagline_line1\` text,
  	\`footer_footer_tagline_line2\` text,
  	\`footer_useful_links_heading\` text,
  	\`footer_services_heading\` text,
  	\`footer_contact_heading\` text,
  	\`footer_book_strategy_discussion_label\` text,
  	\`footer_copyright_text\` text,
  	\`contact_details_display_phone_number\` text,
  	\`contact_details_telephone_link_number\` text,
  	\`contact_details_whats_app_number\` text,
  	\`contact_details_default_whats_app_message\` text,
  	\`contact_details_contact_email\` text,
  	\`contact_details_linked_in_label\` text,
  	\`contact_details_linked_in_u_r_l\` text,
  	\`contact_details_consultancy_location_description\` text,
  	\`form_messages_successful_submission_message\` text,
  	\`form_messages_failed_submission_message\` text,
  	\`form_messages_sending_message\` text,
  	\`form_messages_validation_summary_message\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`header_website_logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`footer_footer_logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`site_settings_header_header_website_logo_idx\` ON \`site_settings\` (\`header_website_logo_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`site_settings_footer_footer_footer_logo_idx\` ON \`site_settings\` (\`footer_footer_logo_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`site_settings__status_idx\` ON \`site_settings\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_site_settings_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_header_website_logo_id\` integer,
  	\`version_header_home_menu_label\` text,
  	\`version_header_about_us_menu_label\` text,
  	\`version_header_our_expertise_menu_label\` text,
  	\`version_header_our_services_menu_label\` text,
  	\`version_header_healthcare_strategy_and_transformation_menu_label\` text,
  	\`version_header_clinical_governance_and_quality_menu_label\` text,
  	\`version_header_nursing_and_workforce_development_menu_label\` text,
  	\`version_header_innovation_and_design_thinking_menu_label\` text,
  	\`version_header_education_and_training_menu_label\` text,
  	\`version_header_contact_us_menu_label\` text,
  	\`version_header_primary_contact_button_label\` text,
  	\`version_mobile_panel_panel_heading\` text,
  	\`version_mobile_panel_contact_heading\` text,
  	\`version_mobile_panel_phone_display_text\` text,
  	\`version_mobile_panel_email_address\` text,
  	\`version_mobile_panel_location_description\` text,
  	\`version_mobile_panel_quick_links_heading\` text,
  	\`version_mobile_panel_follow_us_heading\` text,
  	\`version_footer_footer_logo_id\` integer,
  	\`version_footer_footer_tagline_line1\` text,
  	\`version_footer_footer_tagline_line2\` text,
  	\`version_footer_useful_links_heading\` text,
  	\`version_footer_services_heading\` text,
  	\`version_footer_contact_heading\` text,
  	\`version_footer_book_strategy_discussion_label\` text,
  	\`version_footer_copyright_text\` text,
  	\`version_contact_details_display_phone_number\` text,
  	\`version_contact_details_telephone_link_number\` text,
  	\`version_contact_details_whats_app_number\` text,
  	\`version_contact_details_default_whats_app_message\` text,
  	\`version_contact_details_contact_email\` text,
  	\`version_contact_details_linked_in_label\` text,
  	\`version_contact_details_linked_in_u_r_l\` text,
  	\`version_contact_details_consultancy_location_description\` text,
  	\`version_form_messages_successful_submission_message\` text,
  	\`version_form_messages_failed_submission_message\` text,
  	\`version_form_messages_sending_message\` text,
  	\`version_form_messages_validation_summary_message\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_header_website_logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_footer_footer_logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_site_settings_v_version_header_version_header_website_l_idx\` ON \`_site_settings_v\` (\`version_header_website_logo_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_site_settings_v_version_footer_version_footer_footer_lo_idx\` ON \`_site_settings_v\` (\`version_footer_footer_logo_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_site_settings_v_version_version__status_idx\` ON \`_site_settings_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_site_settings_v_created_at_idx\` ON \`_site_settings_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_site_settings_v_updated_at_idx\` ON \`_site_settings_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_site_settings_v_latest_idx\` ON \`_site_settings_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`home_page_hero_credentials\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_hero_credentials_order_idx\` ON \`home_page_hero_credentials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_hero_credentials_parent_id_idx\` ON \`home_page_hero_credentials\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`home_page_services_service_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_services_service_cards_order_idx\` ON \`home_page_services_service_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_services_service_cards_parent_id_idx\` ON \`home_page_services_service_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`home_page_why_choose_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_why_choose_reason_items_order_idx\` ON \`home_page_why_choose_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_why_choose_reason_items_parent_id_idx\` ON \`home_page_why_choose_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`home_page_strategic_outcomes_outcome_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_strategic_outcomes_outcome_items_order_idx\` ON \`home_page_strategic_outcomes_outcome_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_strategic_outcomes_outcome_items_parent_id_idx\` ON \`home_page_strategic_outcomes_outcome_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`home_page_who_we_work_with_audience_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_who_we_work_with_audience_cards_order_idx\` ON \`home_page_who_we_work_with_audience_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_who_we_work_with_audience_cards_parent_id_idx\` ON \`home_page_who_we_work_with_audience_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`home_page_regional_presence_country_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_regional_presence_country_items_order_idx\` ON \`home_page_regional_presence_country_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_regional_presence_country_items_parent_id_idx\` ON \`home_page_regional_presence_country_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`home_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_main_heading\` text,
  	\`hero_primary_button_label\` text,
  	\`hero_secondary_button_label\` text,
  	\`hero_hero_image_id\` integer,
  	\`intro_section_image_id\` integer,
  	\`intro_section_description\` text,
  	\`services_eyebrow_label\` text,
  	\`services_section_heading\` text,
  	\`services_section_description\` text,
  	\`why_choose_eyebrow_label\` text,
  	\`why_choose_section_heading\` text,
  	\`strategic_outcomes_eyebrow_label\` text,
  	\`strategic_outcomes_section_heading\` text,
  	\`strategic_outcomes_section_description\` text,
  	\`who_we_work_with_eyebrow_label\` text,
  	\`who_we_work_with_section_heading\` text,
  	\`regional_presence_eyebrow_label\` text,
  	\`regional_presence_section_heading\` text,
  	\`regional_presence_main_regional_image_id\` integer,
  	\`final_c_t_a_heading\` text,
  	\`final_c_t_a_description\` text,
  	\`final_c_t_a_primary_button_label\` text,
  	\`final_c_t_a_whats_app_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`seo_social_sharing_image_id\` integer,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`hero_hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`intro_section_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`regional_presence_main_regional_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_hero_hero_hero_image_idx\` ON \`home_page\` (\`hero_hero_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_intro_intro_section_image_idx\` ON \`home_page\` (\`intro_section_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_regional_presence_regional_presence_main_regio_idx\` ON \`home_page\` (\`regional_presence_main_regional_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page_seo_seo_social_sharing_image_idx\` ON \`home_page\` (\`seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`home_page__status_idx\` ON \`home_page\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_home_page_v_version_hero_credentials\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_home_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_hero_credentials_order_idx\` ON \`_home_page_v_version_hero_credentials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_hero_credentials_parent_id_idx\` ON \`_home_page_v_version_hero_credentials\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_home_page_v_version_services_service_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_home_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_services_service_cards_order_idx\` ON \`_home_page_v_version_services_service_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_services_service_cards_parent_id_idx\` ON \`_home_page_v_version_services_service_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_home_page_v_version_why_choose_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_home_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_why_choose_reason_items_order_idx\` ON \`_home_page_v_version_why_choose_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_why_choose_reason_items_parent_id_idx\` ON \`_home_page_v_version_why_choose_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_home_page_v_version_strategic_outcomes_outcome_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_home_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_strategic_outcomes_outcome_items_order_idx\` ON \`_home_page_v_version_strategic_outcomes_outcome_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_strategic_outcomes_outcome_items_parent_id_idx\` ON \`_home_page_v_version_strategic_outcomes_outcome_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_home_page_v_version_who_we_work_with_audience_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_home_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_who_we_work_with_audience_cards_order_idx\` ON \`_home_page_v_version_who_we_work_with_audience_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_who_we_work_with_audience_cards_parent_id_idx\` ON \`_home_page_v_version_who_we_work_with_audience_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_home_page_v_version_regional_presence_country_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_home_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_regional_presence_country_items_order_idx\` ON \`_home_page_v_version_regional_presence_country_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_regional_presence_country_items_parent_id_idx\` ON \`_home_page_v_version_regional_presence_country_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_home_page_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_main_heading\` text,
  	\`version_hero_primary_button_label\` text,
  	\`version_hero_secondary_button_label\` text,
  	\`version_hero_hero_image_id\` integer,
  	\`version_intro_section_image_id\` integer,
  	\`version_intro_section_description\` text,
  	\`version_services_eyebrow_label\` text,
  	\`version_services_section_heading\` text,
  	\`version_services_section_description\` text,
  	\`version_why_choose_eyebrow_label\` text,
  	\`version_why_choose_section_heading\` text,
  	\`version_strategic_outcomes_eyebrow_label\` text,
  	\`version_strategic_outcomes_section_heading\` text,
  	\`version_strategic_outcomes_section_description\` text,
  	\`version_who_we_work_with_eyebrow_label\` text,
  	\`version_who_we_work_with_section_heading\` text,
  	\`version_regional_presence_eyebrow_label\` text,
  	\`version_regional_presence_section_heading\` text,
  	\`version_regional_presence_main_regional_image_id\` integer,
  	\`version_final_c_t_a_heading\` text,
  	\`version_final_c_t_a_description\` text,
  	\`version_final_c_t_a_primary_button_label\` text,
  	\`version_final_c_t_a_whats_app_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`version_seo_social_sharing_image_id\` integer,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_hero_hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_intro_section_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_regional_presence_main_regional_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_hero_version_hero_hero_image_idx\` ON \`_home_page_v\` (\`version_hero_hero_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_intro_version_intro_section_image_idx\` ON \`_home_page_v\` (\`version_intro_section_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_regional_presence_version_regional__idx\` ON \`_home_page_v\` (\`version_regional_presence_main_regional_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_seo_version_seo_social_sharing_imag_idx\` ON \`_home_page_v\` (\`version_seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_version_version__status_idx\` ON \`_home_page_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_created_at_idx\` ON \`_home_page_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_updated_at_idx\` ON \`_home_page_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_home_page_v_latest_idx\` ON \`_home_page_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`about_us_page_about_health_strat_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_us_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_about_health_strat_paragraphs_order_idx\` ON \`about_us_page_about_health_strat_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_about_health_strat_paragraphs_parent_id_idx\` ON \`about_us_page_about_health_strat_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`about_us_page_leadership_profile_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_us_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_leadership_profile_items_order_idx\` ON \`about_us_page_leadership_profile_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_leadership_profile_items_parent_id_idx\` ON \`about_us_page_leadership_profile_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`about_us_page_additional_credentials_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_us_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_additional_credentials_items_order_idx\` ON \`about_us_page_additional_credentials_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_additional_credentials_items_parent_id_idx\` ON \`about_us_page_additional_credentials_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`about_us_page_areas_of_expertise_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_us_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_areas_of_expertise_items_order_idx\` ON \`about_us_page_areas_of_expertise_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_areas_of_expertise_items_parent_id_idx\` ON \`about_us_page_areas_of_expertise_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`about_us_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`page_hero_page_heading\` text,
  	\`page_hero_page_subheading\` text,
  	\`page_hero_image_id\` integer,
  	\`about_health_strat_eyebrow_label\` text,
  	\`about_health_strat_heading\` text,
  	\`founder_profile_heading\` text,
  	\`founder_profile_name\` text,
  	\`founder_profile_position\` text,
  	\`founder_profile_image_id\` integer,
  	\`founder_profile_profile_copy\` text,
  	\`founder_profile_teaching_note\` text,
  	\`leadership_profile_heading\` text,
  	\`additional_credentials_heading\` text,
  	\`areas_of_expertise_heading\` text,
  	\`areas_of_expertise_description\` text,
  	\`final_c_t_a_eyebrow_label\` text,
  	\`final_c_t_a_heading\` text,
  	\`final_c_t_a_description\` text,
  	\`final_c_t_a_supporting_copy\` text,
  	\`final_c_t_a_primary_button_label\` text,
  	\`final_c_t_a_whats_app_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`seo_social_sharing_image_id\` integer,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`page_hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`founder_profile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_page_hero_page_hero_image_idx\` ON \`about_us_page\` (\`page_hero_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_founder_profile_founder_profile_image_idx\` ON \`about_us_page\` (\`founder_profile_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page_seo_seo_social_sharing_image_idx\` ON \`about_us_page\` (\`seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`about_us_page__status_idx\` ON \`about_us_page\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_about_us_page_v_version_about_health_strat_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_us_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_about_health_strat_paragraphs_order_idx\` ON \`_about_us_page_v_version_about_health_strat_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_about_health_strat_paragraphs_parent_id_idx\` ON \`_about_us_page_v_version_about_health_strat_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_about_us_page_v_version_leadership_profile_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_us_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_leadership_profile_items_order_idx\` ON \`_about_us_page_v_version_leadership_profile_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_leadership_profile_items_parent_id_idx\` ON \`_about_us_page_v_version_leadership_profile_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_about_us_page_v_version_additional_credentials_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_us_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_additional_credentials_items_order_idx\` ON \`_about_us_page_v_version_additional_credentials_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_additional_credentials_items_parent_id_idx\` ON \`_about_us_page_v_version_additional_credentials_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_about_us_page_v_version_areas_of_expertise_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_us_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_areas_of_expertise_items_order_idx\` ON \`_about_us_page_v_version_areas_of_expertise_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_areas_of_expertise_items_parent_id_idx\` ON \`_about_us_page_v_version_areas_of_expertise_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_about_us_page_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_page_hero_page_heading\` text,
  	\`version_page_hero_page_subheading\` text,
  	\`version_page_hero_image_id\` integer,
  	\`version_about_health_strat_eyebrow_label\` text,
  	\`version_about_health_strat_heading\` text,
  	\`version_founder_profile_heading\` text,
  	\`version_founder_profile_name\` text,
  	\`version_founder_profile_position\` text,
  	\`version_founder_profile_image_id\` integer,
  	\`version_founder_profile_profile_copy\` text,
  	\`version_founder_profile_teaching_note\` text,
  	\`version_leadership_profile_heading\` text,
  	\`version_additional_credentials_heading\` text,
  	\`version_areas_of_expertise_heading\` text,
  	\`version_areas_of_expertise_description\` text,
  	\`version_final_c_t_a_eyebrow_label\` text,
  	\`version_final_c_t_a_heading\` text,
  	\`version_final_c_t_a_description\` text,
  	\`version_final_c_t_a_supporting_copy\` text,
  	\`version_final_c_t_a_primary_button_label\` text,
  	\`version_final_c_t_a_whats_app_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`version_seo_social_sharing_image_id\` integer,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_page_hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_founder_profile_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_page_hero_version_page_hero_ima_idx\` ON \`_about_us_page_v\` (\`version_page_hero_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_founder_profile_version_founder_idx\` ON \`_about_us_page_v\` (\`version_founder_profile_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_seo_version_seo_social_sharing__idx\` ON \`_about_us_page_v\` (\`version_seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_version_version__status_idx\` ON \`_about_us_page_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_created_at_idx\` ON \`_about_us_page_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_updated_at_idx\` ON \`_about_us_page_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_about_us_page_v_latest_idx\` ON \`_about_us_page_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`our_expertise_page_hero_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_expertise_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_hero_introduction_paragraphs_order_idx\` ON \`our_expertise_page_hero_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_hero_introduction_paragraphs_parent_id_idx\` ON \`our_expertise_page_hero_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`our_expertise_page_regional_engagements_regions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_expertise_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_regional_engagements_regions_order_idx\` ON \`our_expertise_page_regional_engagements_regions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_regional_engagements_regions_parent_id_idx\` ON \`our_expertise_page_regional_engagements_regions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`our_expertise_page_regional_work_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_expertise_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_regional_work_items_order_idx\` ON \`our_expertise_page_regional_work_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_regional_work_items_parent_id_idx\` ON \`our_expertise_page_regional_work_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`our_expertise_page_why_health_strat_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`our_expertise_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_why_health_strat_items_order_idx\` ON \`our_expertise_page_why_health_strat_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_why_health_strat_items_parent_id_idx\` ON \`our_expertise_page_why_health_strat_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`our_expertise_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_introduction_heading\` text,
  	\`hero_introduction_subheading\` text,
  	\`hero_introduction_image_id\` integer,
  	\`areas_of_expertise_image_id\` integer,
  	\`regional_engagements_heading\` text,
  	\`regional_engagements_description\` text,
  	\`regional_engagements_summary\` text,
  	\`regional_work_subheading\` text,
  	\`why_health_strat_heading\` text,
  	\`why_health_strat_subheading\` text,
  	\`final_c_t_a_eyebrow_label\` text,
  	\`final_c_t_a_heading\` text,
  	\`final_c_t_a_background_image_id\` integer,
  	\`final_c_t_a_primary_button_label\` text,
  	\`final_c_t_a_whats_app_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`seo_social_sharing_image_id\` integer,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`hero_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`areas_of_expertise_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`final_c_t_a_background_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_hero_introduction_hero_introduction_i_idx\` ON \`our_expertise_page\` (\`hero_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_areas_of_expertise_image_idx\` ON \`our_expertise_page\` (\`areas_of_expertise_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_final_c_t_a_final_c_t_a_background_im_idx\` ON \`our_expertise_page\` (\`final_c_t_a_background_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page_seo_seo_social_sharing_image_idx\` ON \`our_expertise_page\` (\`seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`our_expertise_page__status_idx\` ON \`our_expertise_page\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_our_expertise_page_v_version_hero_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_our_expertise_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_hero_introduction_paragraphs_order_idx\` ON \`_our_expertise_page_v_version_hero_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_hero_introduction_paragraphs_parent_id_idx\` ON \`_our_expertise_page_v_version_hero_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_our_expertise_page_v_version_regional_engagements_regions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_our_expertise_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_regional_engagements_regions_order_idx\` ON \`_our_expertise_page_v_version_regional_engagements_regions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_regional_engagements_regions_parent_id_idx\` ON \`_our_expertise_page_v_version_regional_engagements_regions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_our_expertise_page_v_version_regional_work_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_our_expertise_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_regional_work_items_order_idx\` ON \`_our_expertise_page_v_version_regional_work_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_regional_work_items_parent_id_idx\` ON \`_our_expertise_page_v_version_regional_work_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_our_expertise_page_v_version_why_health_strat_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_our_expertise_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_why_health_strat_items_order_idx\` ON \`_our_expertise_page_v_version_why_health_strat_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_why_health_strat_items_parent_id_idx\` ON \`_our_expertise_page_v_version_why_health_strat_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_our_expertise_page_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_introduction_heading\` text,
  	\`version_hero_introduction_subheading\` text,
  	\`version_hero_introduction_image_id\` integer,
  	\`version_areas_of_expertise_image_id\` integer,
  	\`version_regional_engagements_heading\` text,
  	\`version_regional_engagements_description\` text,
  	\`version_regional_engagements_summary\` text,
  	\`version_regional_work_subheading\` text,
  	\`version_why_health_strat_heading\` text,
  	\`version_why_health_strat_subheading\` text,
  	\`version_final_c_t_a_eyebrow_label\` text,
  	\`version_final_c_t_a_heading\` text,
  	\`version_final_c_t_a_background_image_id\` integer,
  	\`version_final_c_t_a_primary_button_label\` text,
  	\`version_final_c_t_a_whats_app_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`version_seo_social_sharing_image_id\` integer,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_hero_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_areas_of_expertise_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_final_c_t_a_background_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_hero_introduction_version__idx\` ON \`_our_expertise_page_v\` (\`version_hero_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_version_areas_of_expertise_idx\` ON \`_our_expertise_page_v\` (\`version_areas_of_expertise_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_final_c_t_a_version_final__idx\` ON \`_our_expertise_page_v\` (\`version_final_c_t_a_background_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_seo_version_seo_social_sha_idx\` ON \`_our_expertise_page_v\` (\`version_seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_version_version__status_idx\` ON \`_our_expertise_page_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_created_at_idx\` ON \`_our_expertise_page_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_updated_at_idx\` ON \`_our_expertise_page_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_our_expertise_page_v_latest_idx\` ON \`_our_expertise_page_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_service_introduction_paragraphs_order_idx\` ON \`svc_strategy_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_service_introduction_paragraphs_parent_id_idx\` ON \`svc_strategy_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_key_strengths_items_order_idx\` ON \`svc_strategy_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_key_strengths_items_parent_id_idx\` ON \`svc_strategy_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_key_strengths_items_image_idx\` ON \`svc_strategy_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_achievements_items_order_idx\` ON \`svc_strategy_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_achievements_items_parent_id_idx\` ON \`svc_strategy_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_expertise_cards_items_includes_order_idx\` ON \`svc_strategy_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_expertise_cards_items_includes_parent_id_idx\` ON \`svc_strategy_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_expertise_cards_items_order_idx\` ON \`svc_strategy_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_expertise_cards_items_parent_id_idx\` ON \`svc_strategy_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_expertise_cards_items_image_idx\` ON \`svc_strategy_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_approach_paragraphs_order_idx\` ON \`svc_strategy_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_approach_paragraphs_parent_id_idx\` ON \`svc_strategy_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_approach_principles_order_idx\` ON \`svc_strategy_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_approach_principles_parent_id_idx\` ON \`svc_strategy_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_who_we_work_with_audience_items_order_idx\` ON \`svc_strategy_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_who_we_work_with_audience_items_parent_id_idx\` ON \`svc_strategy_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_why_health_strat_reason_items_order_idx\` ON \`svc_strategy_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_why_health_strat_reason_items_parent_id_idx\` ON \`svc_strategy_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_strategy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_strategic_outcomes_outcomes_order_idx\` ON \`svc_strategy_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_strategic_outcomes_outcomes_parent_id_idx\` ON \`svc_strategy_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_strategy\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`service_header_page_label\` text,
  	\`service_header_service_title\` text,
  	\`service_header_image_id\` integer,
  	\`service_introduction_label\` text,
  	\`service_introduction_heading\` text,
  	\`service_introduction_image_id\` integer,
  	\`achievements_heading\` text,
  	\`achievements_subheading\` text,
  	\`expertise_cards_heading\` text,
  	\`expertise_cards_subheading\` text,
  	\`expertise_cards_description\` text,
  	\`approach_heading\` text,
  	\`approach_subheading\` text,
  	\`approach_principles_heading\` text,
  	\`approach_closing_paragraph\` text,
  	\`who_we_work_with_heading\` text,
  	\`who_we_work_with_subheading\` text,
  	\`who_we_work_with_description\` text,
  	\`why_health_strat_heading\` text,
  	\`why_health_strat_subheading\` text,
  	\`strategic_outcomes_heading\` text,
  	\`strategic_outcomes_subheading\` text,
  	\`strategic_outcomes_closing_statement\` text,
  	\`final_c_t_a_heading\` text,
  	\`final_c_t_a_primary_button_label\` text,
  	\`final_c_t_a_whats_app_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`seo_social_sharing_image_id\` integer,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_service_header_service_header_image_idx\` ON \`svc_strategy\` (\`service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_service_introduction_service_introduction_i_idx\` ON \`svc_strategy\` (\`service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy_seo_seo_social_sharing_image_idx\` ON \`svc_strategy\` (\`seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_strategy__status_idx\` ON \`svc_strategy\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_service_introduction_paragraphs_order_idx\` ON \`_svc_strategy_v_version_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_service_introduction_paragraphs_parent_id_idx\` ON \`_svc_strategy_v_version_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_key_strengths_items_order_idx\` ON \`_svc_strategy_v_version_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_key_strengths_items_parent_id_idx\` ON \`_svc_strategy_v_version_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_key_strengths_items_image_idx\` ON \`_svc_strategy_v_version_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_achievements_items_order_idx\` ON \`_svc_strategy_v_version_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_achievements_items_parent_id_idx\` ON \`_svc_strategy_v_version_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v_version_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_expertise_cards_items_includes_order_idx\` ON \`_svc_strategy_v_version_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_expertise_cards_items_includes_parent_id_idx\` ON \`_svc_strategy_v_version_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_expertise_cards_items_order_idx\` ON \`_svc_strategy_v_version_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_expertise_cards_items_parent_id_idx\` ON \`_svc_strategy_v_version_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_expertise_cards_items_image_idx\` ON \`_svc_strategy_v_version_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_approach_paragraphs_order_idx\` ON \`_svc_strategy_v_version_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_approach_paragraphs_parent_id_idx\` ON \`_svc_strategy_v_version_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_approach_principles_order_idx\` ON \`_svc_strategy_v_version_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_approach_principles_parent_id_idx\` ON \`_svc_strategy_v_version_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_who_we_work_with_audience_items_order_idx\` ON \`_svc_strategy_v_version_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_who_we_work_with_audience_items_parent_id_idx\` ON \`_svc_strategy_v_version_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_why_health_strat_reason_items_order_idx\` ON \`_svc_strategy_v_version_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_why_health_strat_reason_items_parent_id_idx\` ON \`_svc_strategy_v_version_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v_version_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_strategy_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_strategic_outcomes_outcomes_order_idx\` ON \`_svc_strategy_v_version_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_strategic_outcomes_outcomes_parent_id_idx\` ON \`_svc_strategy_v_version_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_strategy_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_service_header_page_label\` text,
  	\`version_service_header_service_title\` text,
  	\`version_service_header_image_id\` integer,
  	\`version_service_introduction_label\` text,
  	\`version_service_introduction_heading\` text,
  	\`version_service_introduction_image_id\` integer,
  	\`version_achievements_heading\` text,
  	\`version_achievements_subheading\` text,
  	\`version_expertise_cards_heading\` text,
  	\`version_expertise_cards_subheading\` text,
  	\`version_expertise_cards_description\` text,
  	\`version_approach_heading\` text,
  	\`version_approach_subheading\` text,
  	\`version_approach_principles_heading\` text,
  	\`version_approach_closing_paragraph\` text,
  	\`version_who_we_work_with_heading\` text,
  	\`version_who_we_work_with_subheading\` text,
  	\`version_who_we_work_with_description\` text,
  	\`version_why_health_strat_heading\` text,
  	\`version_why_health_strat_subheading\` text,
  	\`version_strategic_outcomes_heading\` text,
  	\`version_strategic_outcomes_subheading\` text,
  	\`version_strategic_outcomes_closing_statement\` text,
  	\`version_final_c_t_a_heading\` text,
  	\`version_final_c_t_a_primary_button_label\` text,
  	\`version_final_c_t_a_whats_app_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`version_seo_social_sharing_image_id\` integer,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_service_header_version_service_h_idx\` ON \`_svc_strategy_v\` (\`version_service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_service_introduction_version_ser_idx\` ON \`_svc_strategy_v\` (\`version_service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_seo_version_seo_social_sharing_i_idx\` ON \`_svc_strategy_v\` (\`version_seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_version_version__status_idx\` ON \`_svc_strategy_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_created_at_idx\` ON \`_svc_strategy_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_updated_at_idx\` ON \`_svc_strategy_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_strategy_v_latest_idx\` ON \`_svc_strategy_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_service_introduction_paragraphs_order_idx\` ON \`svc_clinical_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_service_introduction_paragraphs_parent_id_idx\` ON \`svc_clinical_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_key_strengths_items_order_idx\` ON \`svc_clinical_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_key_strengths_items_parent_id_idx\` ON \`svc_clinical_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_key_strengths_items_image_idx\` ON \`svc_clinical_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_achievements_items_order_idx\` ON \`svc_clinical_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_achievements_items_parent_id_idx\` ON \`svc_clinical_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_expertise_cards_items_includes_order_idx\` ON \`svc_clinical_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_expertise_cards_items_includes_parent_id_idx\` ON \`svc_clinical_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_expertise_cards_items_order_idx\` ON \`svc_clinical_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_expertise_cards_items_parent_id_idx\` ON \`svc_clinical_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_expertise_cards_items_image_idx\` ON \`svc_clinical_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_approach_paragraphs_order_idx\` ON \`svc_clinical_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_approach_paragraphs_parent_id_idx\` ON \`svc_clinical_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_approach_principles_order_idx\` ON \`svc_clinical_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_approach_principles_parent_id_idx\` ON \`svc_clinical_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_who_we_work_with_audience_items_order_idx\` ON \`svc_clinical_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_who_we_work_with_audience_items_parent_id_idx\` ON \`svc_clinical_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_why_health_strat_reason_items_order_idx\` ON \`svc_clinical_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_why_health_strat_reason_items_parent_id_idx\` ON \`svc_clinical_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_clinical\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_strategic_outcomes_outcomes_order_idx\` ON \`svc_clinical_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_strategic_outcomes_outcomes_parent_id_idx\` ON \`svc_clinical_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_clinical\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`service_header_page_label\` text,
  	\`service_header_service_title\` text,
  	\`service_header_image_id\` integer,
  	\`service_introduction_label\` text,
  	\`service_introduction_heading\` text,
  	\`service_introduction_image_id\` integer,
  	\`achievements_heading\` text,
  	\`achievements_subheading\` text,
  	\`expertise_cards_heading\` text,
  	\`expertise_cards_subheading\` text,
  	\`expertise_cards_description\` text,
  	\`approach_heading\` text,
  	\`approach_subheading\` text,
  	\`approach_principles_heading\` text,
  	\`approach_closing_paragraph\` text,
  	\`who_we_work_with_heading\` text,
  	\`who_we_work_with_subheading\` text,
  	\`who_we_work_with_description\` text,
  	\`why_health_strat_heading\` text,
  	\`why_health_strat_subheading\` text,
  	\`strategic_outcomes_heading\` text,
  	\`strategic_outcomes_subheading\` text,
  	\`strategic_outcomes_closing_statement\` text,
  	\`final_c_t_a_heading\` text,
  	\`final_c_t_a_primary_button_label\` text,
  	\`final_c_t_a_whats_app_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`seo_social_sharing_image_id\` integer,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_service_header_service_header_image_idx\` ON \`svc_clinical\` (\`service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_service_introduction_service_introduction_i_idx\` ON \`svc_clinical\` (\`service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical_seo_seo_social_sharing_image_idx\` ON \`svc_clinical\` (\`seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_clinical__status_idx\` ON \`svc_clinical\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_service_introduction_paragraphs_order_idx\` ON \`_svc_clinical_v_version_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_service_introduction_paragraphs_parent_id_idx\` ON \`_svc_clinical_v_version_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_key_strengths_items_order_idx\` ON \`_svc_clinical_v_version_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_key_strengths_items_parent_id_idx\` ON \`_svc_clinical_v_version_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_key_strengths_items_image_idx\` ON \`_svc_clinical_v_version_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_achievements_items_order_idx\` ON \`_svc_clinical_v_version_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_achievements_items_parent_id_idx\` ON \`_svc_clinical_v_version_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v_version_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_expertise_cards_items_includes_order_idx\` ON \`_svc_clinical_v_version_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_expertise_cards_items_includes_parent_id_idx\` ON \`_svc_clinical_v_version_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_expertise_cards_items_order_idx\` ON \`_svc_clinical_v_version_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_expertise_cards_items_parent_id_idx\` ON \`_svc_clinical_v_version_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_expertise_cards_items_image_idx\` ON \`_svc_clinical_v_version_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_approach_paragraphs_order_idx\` ON \`_svc_clinical_v_version_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_approach_paragraphs_parent_id_idx\` ON \`_svc_clinical_v_version_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_approach_principles_order_idx\` ON \`_svc_clinical_v_version_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_approach_principles_parent_id_idx\` ON \`_svc_clinical_v_version_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_who_we_work_with_audience_items_order_idx\` ON \`_svc_clinical_v_version_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_who_we_work_with_audience_items_parent_id_idx\` ON \`_svc_clinical_v_version_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_why_health_strat_reason_items_order_idx\` ON \`_svc_clinical_v_version_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_why_health_strat_reason_items_parent_id_idx\` ON \`_svc_clinical_v_version_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v_version_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_clinical_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_strategic_outcomes_outcomes_order_idx\` ON \`_svc_clinical_v_version_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_strategic_outcomes_outcomes_parent_id_idx\` ON \`_svc_clinical_v_version_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_clinical_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_service_header_page_label\` text,
  	\`version_service_header_service_title\` text,
  	\`version_service_header_image_id\` integer,
  	\`version_service_introduction_label\` text,
  	\`version_service_introduction_heading\` text,
  	\`version_service_introduction_image_id\` integer,
  	\`version_achievements_heading\` text,
  	\`version_achievements_subheading\` text,
  	\`version_expertise_cards_heading\` text,
  	\`version_expertise_cards_subheading\` text,
  	\`version_expertise_cards_description\` text,
  	\`version_approach_heading\` text,
  	\`version_approach_subheading\` text,
  	\`version_approach_principles_heading\` text,
  	\`version_approach_closing_paragraph\` text,
  	\`version_who_we_work_with_heading\` text,
  	\`version_who_we_work_with_subheading\` text,
  	\`version_who_we_work_with_description\` text,
  	\`version_why_health_strat_heading\` text,
  	\`version_why_health_strat_subheading\` text,
  	\`version_strategic_outcomes_heading\` text,
  	\`version_strategic_outcomes_subheading\` text,
  	\`version_strategic_outcomes_closing_statement\` text,
  	\`version_final_c_t_a_heading\` text,
  	\`version_final_c_t_a_primary_button_label\` text,
  	\`version_final_c_t_a_whats_app_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`version_seo_social_sharing_image_id\` integer,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_service_header_version_service_h_idx\` ON \`_svc_clinical_v\` (\`version_service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_service_introduction_version_ser_idx\` ON \`_svc_clinical_v\` (\`version_service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_seo_version_seo_social_sharing_i_idx\` ON \`_svc_clinical_v\` (\`version_seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_version_version__status_idx\` ON \`_svc_clinical_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_created_at_idx\` ON \`_svc_clinical_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_updated_at_idx\` ON \`_svc_clinical_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_clinical_v_latest_idx\` ON \`_svc_clinical_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_service_introduction_paragraphs_order_idx\` ON \`svc_nursing_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_service_introduction_paragraphs_parent_id_idx\` ON \`svc_nursing_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_key_strengths_items_order_idx\` ON \`svc_nursing_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_key_strengths_items_parent_id_idx\` ON \`svc_nursing_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_key_strengths_items_image_idx\` ON \`svc_nursing_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_achievements_items_order_idx\` ON \`svc_nursing_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_achievements_items_parent_id_idx\` ON \`svc_nursing_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_expertise_cards_items_includes_order_idx\` ON \`svc_nursing_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_expertise_cards_items_includes_parent_id_idx\` ON \`svc_nursing_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_expertise_cards_items_order_idx\` ON \`svc_nursing_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_expertise_cards_items_parent_id_idx\` ON \`svc_nursing_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_expertise_cards_items_image_idx\` ON \`svc_nursing_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_approach_paragraphs_order_idx\` ON \`svc_nursing_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_approach_paragraphs_parent_id_idx\` ON \`svc_nursing_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_approach_principles_order_idx\` ON \`svc_nursing_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_approach_principles_parent_id_idx\` ON \`svc_nursing_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_who_we_work_with_audience_items_order_idx\` ON \`svc_nursing_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_who_we_work_with_audience_items_parent_id_idx\` ON \`svc_nursing_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_why_health_strat_reason_items_order_idx\` ON \`svc_nursing_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_why_health_strat_reason_items_parent_id_idx\` ON \`svc_nursing_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_nursing\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_strategic_outcomes_outcomes_order_idx\` ON \`svc_nursing_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_strategic_outcomes_outcomes_parent_id_idx\` ON \`svc_nursing_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_nursing\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`service_header_page_label\` text,
  	\`service_header_service_title\` text,
  	\`service_header_image_id\` integer,
  	\`service_introduction_label\` text,
  	\`service_introduction_heading\` text,
  	\`service_introduction_image_id\` integer,
  	\`achievements_heading\` text,
  	\`achievements_subheading\` text,
  	\`expertise_cards_heading\` text,
  	\`expertise_cards_subheading\` text,
  	\`expertise_cards_description\` text,
  	\`approach_heading\` text,
  	\`approach_subheading\` text,
  	\`approach_principles_heading\` text,
  	\`approach_closing_paragraph\` text,
  	\`who_we_work_with_heading\` text,
  	\`who_we_work_with_subheading\` text,
  	\`who_we_work_with_description\` text,
  	\`why_health_strat_heading\` text,
  	\`why_health_strat_subheading\` text,
  	\`strategic_outcomes_heading\` text,
  	\`strategic_outcomes_subheading\` text,
  	\`strategic_outcomes_closing_statement\` text,
  	\`final_c_t_a_heading\` text,
  	\`final_c_t_a_primary_button_label\` text,
  	\`final_c_t_a_whats_app_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`seo_social_sharing_image_id\` integer,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_service_header_service_header_image_idx\` ON \`svc_nursing\` (\`service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_service_introduction_service_introduction_im_idx\` ON \`svc_nursing\` (\`service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing_seo_seo_social_sharing_image_idx\` ON \`svc_nursing\` (\`seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_nursing__status_idx\` ON \`svc_nursing\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_service_introduction_paragraphs_order_idx\` ON \`_svc_nursing_v_version_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_service_introduction_paragraphs_parent_id_idx\` ON \`_svc_nursing_v_version_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_key_strengths_items_order_idx\` ON \`_svc_nursing_v_version_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_key_strengths_items_parent_id_idx\` ON \`_svc_nursing_v_version_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_key_strengths_items_image_idx\` ON \`_svc_nursing_v_version_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_achievements_items_order_idx\` ON \`_svc_nursing_v_version_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_achievements_items_parent_id_idx\` ON \`_svc_nursing_v_version_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v_version_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_expertise_cards_items_includes_order_idx\` ON \`_svc_nursing_v_version_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_expertise_cards_items_includes_parent_id_idx\` ON \`_svc_nursing_v_version_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_expertise_cards_items_order_idx\` ON \`_svc_nursing_v_version_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_expertise_cards_items_parent_id_idx\` ON \`_svc_nursing_v_version_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_expertise_cards_items_image_idx\` ON \`_svc_nursing_v_version_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_approach_paragraphs_order_idx\` ON \`_svc_nursing_v_version_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_approach_paragraphs_parent_id_idx\` ON \`_svc_nursing_v_version_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_approach_principles_order_idx\` ON \`_svc_nursing_v_version_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_approach_principles_parent_id_idx\` ON \`_svc_nursing_v_version_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_who_we_work_with_audience_items_order_idx\` ON \`_svc_nursing_v_version_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_who_we_work_with_audience_items_parent_id_idx\` ON \`_svc_nursing_v_version_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_why_health_strat_reason_items_order_idx\` ON \`_svc_nursing_v_version_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_why_health_strat_reason_items_parent_id_idx\` ON \`_svc_nursing_v_version_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v_version_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_nursing_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_strategic_outcomes_outcomes_order_idx\` ON \`_svc_nursing_v_version_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_strategic_outcomes_outcomes_parent_id_idx\` ON \`_svc_nursing_v_version_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_nursing_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_service_header_page_label\` text,
  	\`version_service_header_service_title\` text,
  	\`version_service_header_image_id\` integer,
  	\`version_service_introduction_label\` text,
  	\`version_service_introduction_heading\` text,
  	\`version_service_introduction_image_id\` integer,
  	\`version_achievements_heading\` text,
  	\`version_achievements_subheading\` text,
  	\`version_expertise_cards_heading\` text,
  	\`version_expertise_cards_subheading\` text,
  	\`version_expertise_cards_description\` text,
  	\`version_approach_heading\` text,
  	\`version_approach_subheading\` text,
  	\`version_approach_principles_heading\` text,
  	\`version_approach_closing_paragraph\` text,
  	\`version_who_we_work_with_heading\` text,
  	\`version_who_we_work_with_subheading\` text,
  	\`version_who_we_work_with_description\` text,
  	\`version_why_health_strat_heading\` text,
  	\`version_why_health_strat_subheading\` text,
  	\`version_strategic_outcomes_heading\` text,
  	\`version_strategic_outcomes_subheading\` text,
  	\`version_strategic_outcomes_closing_statement\` text,
  	\`version_final_c_t_a_heading\` text,
  	\`version_final_c_t_a_primary_button_label\` text,
  	\`version_final_c_t_a_whats_app_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`version_seo_social_sharing_image_id\` integer,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_service_header_version_service_he_idx\` ON \`_svc_nursing_v\` (\`version_service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_service_introduction_version_serv_idx\` ON \`_svc_nursing_v\` (\`version_service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_seo_version_seo_social_sharing_im_idx\` ON \`_svc_nursing_v\` (\`version_seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_version_version__status_idx\` ON \`_svc_nursing_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_created_at_idx\` ON \`_svc_nursing_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_updated_at_idx\` ON \`_svc_nursing_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_nursing_v_latest_idx\` ON \`_svc_nursing_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_service_introduction_paragraphs_order_idx\` ON \`svc_innovation_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_service_introduction_paragraphs_parent_id_idx\` ON \`svc_innovation_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_key_strengths_items_order_idx\` ON \`svc_innovation_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_key_strengths_items_parent_id_idx\` ON \`svc_innovation_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_key_strengths_items_image_idx\` ON \`svc_innovation_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_achievements_items_order_idx\` ON \`svc_innovation_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_achievements_items_parent_id_idx\` ON \`svc_innovation_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_expertise_cards_items_includes_order_idx\` ON \`svc_innovation_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_expertise_cards_items_includes_parent_id_idx\` ON \`svc_innovation_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_expertise_cards_items_order_idx\` ON \`svc_innovation_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_expertise_cards_items_parent_id_idx\` ON \`svc_innovation_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_expertise_cards_items_image_idx\` ON \`svc_innovation_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_approach_paragraphs_order_idx\` ON \`svc_innovation_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_approach_paragraphs_parent_id_idx\` ON \`svc_innovation_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_approach_principles_order_idx\` ON \`svc_innovation_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_approach_principles_parent_id_idx\` ON \`svc_innovation_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_who_we_work_with_audience_items_order_idx\` ON \`svc_innovation_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_who_we_work_with_audience_items_parent_id_idx\` ON \`svc_innovation_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_why_health_strat_reason_items_order_idx\` ON \`svc_innovation_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_why_health_strat_reason_items_parent_id_idx\` ON \`svc_innovation_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_innovation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_strategic_outcomes_outcomes_order_idx\` ON \`svc_innovation_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_strategic_outcomes_outcomes_parent_id_idx\` ON \`svc_innovation_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_innovation\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`service_header_page_label\` text,
  	\`service_header_service_title\` text,
  	\`service_header_image_id\` integer,
  	\`service_introduction_label\` text,
  	\`service_introduction_heading\` text,
  	\`service_introduction_image_id\` integer,
  	\`achievements_heading\` text,
  	\`achievements_subheading\` text,
  	\`expertise_cards_heading\` text,
  	\`expertise_cards_subheading\` text,
  	\`expertise_cards_description\` text,
  	\`approach_heading\` text,
  	\`approach_subheading\` text,
  	\`approach_principles_heading\` text,
  	\`approach_closing_paragraph\` text,
  	\`who_we_work_with_heading\` text,
  	\`who_we_work_with_subheading\` text,
  	\`who_we_work_with_description\` text,
  	\`why_health_strat_heading\` text,
  	\`why_health_strat_subheading\` text,
  	\`strategic_outcomes_heading\` text,
  	\`strategic_outcomes_subheading\` text,
  	\`strategic_outcomes_closing_statement\` text,
  	\`final_c_t_a_heading\` text,
  	\`final_c_t_a_primary_button_label\` text,
  	\`final_c_t_a_whats_app_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`seo_social_sharing_image_id\` integer,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_service_header_service_header_image_idx\` ON \`svc_innovation\` (\`service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_service_introduction_service_introduction_idx\` ON \`svc_innovation\` (\`service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation_seo_seo_social_sharing_image_idx\` ON \`svc_innovation\` (\`seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_innovation__status_idx\` ON \`svc_innovation\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_service_introduction_paragraphs_order_idx\` ON \`_svc_innovation_v_version_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_service_introduction_paragraphs_parent_id_idx\` ON \`_svc_innovation_v_version_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_key_strengths_items_order_idx\` ON \`_svc_innovation_v_version_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_key_strengths_items_parent_id_idx\` ON \`_svc_innovation_v_version_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_key_strengths_items_image_idx\` ON \`_svc_innovation_v_version_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_achievements_items_order_idx\` ON \`_svc_innovation_v_version_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_achievements_items_parent_id_idx\` ON \`_svc_innovation_v_version_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v_version_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_expertise_cards_items_includes_order_idx\` ON \`_svc_innovation_v_version_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_expertise_cards_items_includes_parent_id_idx\` ON \`_svc_innovation_v_version_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_expertise_cards_items_order_idx\` ON \`_svc_innovation_v_version_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_expertise_cards_items_parent_id_idx\` ON \`_svc_innovation_v_version_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_expertise_cards_items_image_idx\` ON \`_svc_innovation_v_version_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_approach_paragraphs_order_idx\` ON \`_svc_innovation_v_version_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_approach_paragraphs_parent_id_idx\` ON \`_svc_innovation_v_version_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_approach_principles_order_idx\` ON \`_svc_innovation_v_version_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_approach_principles_parent_id_idx\` ON \`_svc_innovation_v_version_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_who_we_work_with_audience_items_order_idx\` ON \`_svc_innovation_v_version_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_who_we_work_with_audience_items_parent_id_idx\` ON \`_svc_innovation_v_version_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_why_health_strat_reason_items_order_idx\` ON \`_svc_innovation_v_version_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_why_health_strat_reason_items_parent_id_idx\` ON \`_svc_innovation_v_version_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v_version_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_innovation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_strategic_outcomes_outcomes_order_idx\` ON \`_svc_innovation_v_version_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_strategic_outcomes_outcomes_parent_id_idx\` ON \`_svc_innovation_v_version_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_innovation_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_service_header_page_label\` text,
  	\`version_service_header_service_title\` text,
  	\`version_service_header_image_id\` integer,
  	\`version_service_introduction_label\` text,
  	\`version_service_introduction_heading\` text,
  	\`version_service_introduction_image_id\` integer,
  	\`version_achievements_heading\` text,
  	\`version_achievements_subheading\` text,
  	\`version_expertise_cards_heading\` text,
  	\`version_expertise_cards_subheading\` text,
  	\`version_expertise_cards_description\` text,
  	\`version_approach_heading\` text,
  	\`version_approach_subheading\` text,
  	\`version_approach_principles_heading\` text,
  	\`version_approach_closing_paragraph\` text,
  	\`version_who_we_work_with_heading\` text,
  	\`version_who_we_work_with_subheading\` text,
  	\`version_who_we_work_with_description\` text,
  	\`version_why_health_strat_heading\` text,
  	\`version_why_health_strat_subheading\` text,
  	\`version_strategic_outcomes_heading\` text,
  	\`version_strategic_outcomes_subheading\` text,
  	\`version_strategic_outcomes_closing_statement\` text,
  	\`version_final_c_t_a_heading\` text,
  	\`version_final_c_t_a_primary_button_label\` text,
  	\`version_final_c_t_a_whats_app_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`version_seo_social_sharing_image_id\` integer,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_service_header_version_service_idx\` ON \`_svc_innovation_v\` (\`version_service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_service_introduction_version_s_idx\` ON \`_svc_innovation_v\` (\`version_service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_seo_version_seo_social_sharing_idx\` ON \`_svc_innovation_v\` (\`version_seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_version_version__status_idx\` ON \`_svc_innovation_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_created_at_idx\` ON \`_svc_innovation_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_updated_at_idx\` ON \`_svc_innovation_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_innovation_v_latest_idx\` ON \`_svc_innovation_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_service_introduction_paragraphs_order_idx\` ON \`svc_education_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_service_introduction_paragraphs_parent_id_idx\` ON \`svc_education_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_key_strengths_items_order_idx\` ON \`svc_education_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_key_strengths_items_parent_id_idx\` ON \`svc_education_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_key_strengths_items_image_idx\` ON \`svc_education_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_achievements_items_order_idx\` ON \`svc_education_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_achievements_items_parent_id_idx\` ON \`svc_education_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_expertise_cards_items_includes_order_idx\` ON \`svc_education_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_expertise_cards_items_includes_parent_id_idx\` ON \`svc_education_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_expertise_cards_items_order_idx\` ON \`svc_education_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_expertise_cards_items_parent_id_idx\` ON \`svc_education_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_expertise_cards_items_image_idx\` ON \`svc_education_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_approach_paragraphs_order_idx\` ON \`svc_education_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_approach_paragraphs_parent_id_idx\` ON \`svc_education_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_approach_principles_order_idx\` ON \`svc_education_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_approach_principles_parent_id_idx\` ON \`svc_education_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_who_we_work_with_audience_items_order_idx\` ON \`svc_education_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_who_we_work_with_audience_items_parent_id_idx\` ON \`svc_education_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_why_health_strat_reason_items_order_idx\` ON \`svc_education_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_why_health_strat_reason_items_parent_id_idx\` ON \`svc_education_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`svc_education\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_strategic_outcomes_outcomes_order_idx\` ON \`svc_education_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_strategic_outcomes_outcomes_parent_id_idx\` ON \`svc_education_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`svc_education\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`service_header_page_label\` text,
  	\`service_header_service_title\` text,
  	\`service_header_image_id\` integer,
  	\`service_introduction_label\` text,
  	\`service_introduction_heading\` text,
  	\`service_introduction_image_id\` integer,
  	\`achievements_heading\` text,
  	\`achievements_subheading\` text,
  	\`expertise_cards_heading\` text,
  	\`expertise_cards_subheading\` text,
  	\`expertise_cards_description\` text,
  	\`approach_heading\` text,
  	\`approach_subheading\` text,
  	\`approach_principles_heading\` text,
  	\`approach_closing_paragraph\` text,
  	\`who_we_work_with_heading\` text,
  	\`who_we_work_with_subheading\` text,
  	\`who_we_work_with_description\` text,
  	\`why_health_strat_heading\` text,
  	\`why_health_strat_subheading\` text,
  	\`strategic_outcomes_heading\` text,
  	\`strategic_outcomes_subheading\` text,
  	\`strategic_outcomes_closing_statement\` text,
  	\`final_c_t_a_heading\` text,
  	\`final_c_t_a_primary_button_label\` text,
  	\`final_c_t_a_whats_app_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`seo_social_sharing_image_id\` integer,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_service_header_service_header_image_idx\` ON \`svc_education\` (\`service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_service_introduction_service_introduction__idx\` ON \`svc_education\` (\`service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education_seo_seo_social_sharing_image_idx\` ON \`svc_education\` (\`seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`svc_education__status_idx\` ON \`svc_education\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_service_introduction_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_service_introduction_paragraphs_order_idx\` ON \`_svc_education_v_version_service_introduction_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_service_introduction_paragraphs_parent_id_idx\` ON \`_svc_education_v_version_service_introduction_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_key_strengths_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_key_strengths_items_order_idx\` ON \`_svc_education_v_version_key_strengths_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_key_strengths_items_parent_id_idx\` ON \`_svc_education_v_version_key_strengths_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_key_strengths_items_image_idx\` ON \`_svc_education_v_version_key_strengths_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_achievements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_achievements_items_order_idx\` ON \`_svc_education_v_version_achievements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_achievements_items_parent_id_idx\` ON \`_svc_education_v_version_achievements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_expertise_cards_items_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v_version_expertise_cards_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_expertise_cards_items_includes_order_idx\` ON \`_svc_education_v_version_expertise_cards_items_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_expertise_cards_items_includes_parent_id_idx\` ON \`_svc_education_v_version_expertise_cards_items_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_expertise_cards_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`image_id\` integer,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_expertise_cards_items_order_idx\` ON \`_svc_education_v_version_expertise_cards_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_expertise_cards_items_parent_id_idx\` ON \`_svc_education_v_version_expertise_cards_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_expertise_cards_items_image_idx\` ON \`_svc_education_v_version_expertise_cards_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_approach_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_approach_paragraphs_order_idx\` ON \`_svc_education_v_version_approach_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_approach_paragraphs_parent_id_idx\` ON \`_svc_education_v_version_approach_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_approach_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_approach_principles_order_idx\` ON \`_svc_education_v_version_approach_principles\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_approach_principles_parent_id_idx\` ON \`_svc_education_v_version_approach_principles\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_who_we_work_with_audience_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_who_we_work_with_audience_items_order_idx\` ON \`_svc_education_v_version_who_we_work_with_audience_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_who_we_work_with_audience_items_parent_id_idx\` ON \`_svc_education_v_version_who_we_work_with_audience_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_why_health_strat_reason_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_why_health_strat_reason_items_order_idx\` ON \`_svc_education_v_version_why_health_strat_reason_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_why_health_strat_reason_items_parent_id_idx\` ON \`_svc_education_v_version_why_health_strat_reason_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v_version_strategic_outcomes_outcomes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_svc_education_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_strategic_outcomes_outcomes_order_idx\` ON \`_svc_education_v_version_strategic_outcomes_outcomes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_strategic_outcomes_outcomes_parent_id_idx\` ON \`_svc_education_v_version_strategic_outcomes_outcomes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_svc_education_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_service_header_page_label\` text,
  	\`version_service_header_service_title\` text,
  	\`version_service_header_image_id\` integer,
  	\`version_service_introduction_label\` text,
  	\`version_service_introduction_heading\` text,
  	\`version_service_introduction_image_id\` integer,
  	\`version_achievements_heading\` text,
  	\`version_achievements_subheading\` text,
  	\`version_expertise_cards_heading\` text,
  	\`version_expertise_cards_subheading\` text,
  	\`version_expertise_cards_description\` text,
  	\`version_approach_heading\` text,
  	\`version_approach_subheading\` text,
  	\`version_approach_principles_heading\` text,
  	\`version_approach_closing_paragraph\` text,
  	\`version_who_we_work_with_heading\` text,
  	\`version_who_we_work_with_subheading\` text,
  	\`version_who_we_work_with_description\` text,
  	\`version_why_health_strat_heading\` text,
  	\`version_why_health_strat_subheading\` text,
  	\`version_strategic_outcomes_heading\` text,
  	\`version_strategic_outcomes_subheading\` text,
  	\`version_strategic_outcomes_closing_statement\` text,
  	\`version_final_c_t_a_heading\` text,
  	\`version_final_c_t_a_primary_button_label\` text,
  	\`version_final_c_t_a_whats_app_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`version_seo_social_sharing_image_id\` integer,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_service_header_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_service_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_service_header_version_service__idx\` ON \`_svc_education_v\` (\`version_service_header_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_service_introduction_version_se_idx\` ON \`_svc_education_v\` (\`version_service_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_seo_version_seo_social_sharing__idx\` ON \`_svc_education_v\` (\`version_seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_version_version__status_idx\` ON \`_svc_education_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_created_at_idx\` ON \`_svc_education_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_updated_at_idx\` ON \`_svc_education_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_svc_education_v_latest_idx\` ON \`_svc_education_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`contact_us_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`page_hero_heading\` text,
  	\`page_hero_subheading\` text,
  	\`page_hero_description\` text,
  	\`contact_introduction_image_id\` integer,
  	\`contact_introduction_heading\` text,
  	\`contact_introduction_description\` text,
  	\`contact_methods_email_label\` text,
  	\`contact_methods_whats_app_label\` text,
  	\`contact_methods_linked_in_label\` text,
  	\`contact_form_heading\` text,
  	\`contact_form_description\` text,
  	\`contact_form_name_label\` text,
  	\`contact_form_email_label\` text,
  	\`contact_form_subject_label\` text,
  	\`contact_form_message_label\` text,
  	\`contact_form_submit_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`seo_social_sharing_image_id\` integer,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`contact_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`contact_us_page_contact_introduction_contact_introductio_idx\` ON \`contact_us_page\` (\`contact_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`contact_us_page_seo_seo_social_sharing_image_idx\` ON \`contact_us_page\` (\`seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`contact_us_page__status_idx\` ON \`contact_us_page\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE IF NOT EXISTS \`_contact_us_page_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_page_hero_heading\` text,
  	\`version_page_hero_subheading\` text,
  	\`version_page_hero_description\` text,
  	\`version_contact_introduction_image_id\` integer,
  	\`version_contact_introduction_heading\` text,
  	\`version_contact_introduction_description\` text,
  	\`version_contact_methods_email_label\` text,
  	\`version_contact_methods_whats_app_label\` text,
  	\`version_contact_methods_linked_in_label\` text,
  	\`version_contact_form_heading\` text,
  	\`version_contact_form_description\` text,
  	\`version_contact_form_name_label\` text,
  	\`version_contact_form_email_label\` text,
  	\`version_contact_form_subject_label\` text,
  	\`version_contact_form_message_label\` text,
  	\`version_contact_form_submit_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`version_seo_social_sharing_image_id\` integer,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_contact_introduction_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_social_sharing_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_contact_us_page_v_version_contact_introduction_version__idx\` ON \`_contact_us_page_v\` (\`version_contact_introduction_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_contact_us_page_v_version_seo_version_seo_social_sharin_idx\` ON \`_contact_us_page_v\` (\`version_seo_social_sharing_image_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_contact_us_page_v_version_version__status_idx\` ON \`_contact_us_page_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_contact_us_page_v_created_at_idx\` ON \`_contact_us_page_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_contact_us_page_v_updated_at_idx\` ON \`_contact_us_page_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`_contact_us_page_v_latest_idx\` ON \`_contact_us_page_v\` (\`latest\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v\`;`)
  await db.run(sql`DROP TABLE \`home_page_hero_credentials\`;`)
  await db.run(sql`DROP TABLE \`home_page_services_service_cards\`;`)
  await db.run(sql`DROP TABLE \`home_page_why_choose_reason_items\`;`)
  await db.run(sql`DROP TABLE \`home_page_strategic_outcomes_outcome_items\`;`)
  await db.run(sql`DROP TABLE \`home_page_who_we_work_with_audience_cards\`;`)
  await db.run(sql`DROP TABLE \`home_page_regional_presence_country_items\`;`)
  await db.run(sql`DROP TABLE \`home_page\`;`)
  await db.run(sql`DROP TABLE \`_home_page_v_version_hero_credentials\`;`)
  await db.run(sql`DROP TABLE \`_home_page_v_version_services_service_cards\`;`)
  await db.run(sql`DROP TABLE \`_home_page_v_version_why_choose_reason_items\`;`)
  await db.run(sql`DROP TABLE \`_home_page_v_version_strategic_outcomes_outcome_items\`;`)
  await db.run(sql`DROP TABLE \`_home_page_v_version_who_we_work_with_audience_cards\`;`)
  await db.run(sql`DROP TABLE \`_home_page_v_version_regional_presence_country_items\`;`)
  await db.run(sql`DROP TABLE \`_home_page_v\`;`)
  await db.run(sql`DROP TABLE \`about_us_page_about_health_strat_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`about_us_page_leadership_profile_items\`;`)
  await db.run(sql`DROP TABLE \`about_us_page_additional_credentials_items\`;`)
  await db.run(sql`DROP TABLE \`about_us_page_areas_of_expertise_items\`;`)
  await db.run(sql`DROP TABLE \`about_us_page\`;`)
  await db.run(sql`DROP TABLE \`_about_us_page_v_version_about_health_strat_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_about_us_page_v_version_leadership_profile_items\`;`)
  await db.run(sql`DROP TABLE \`_about_us_page_v_version_additional_credentials_items\`;`)
  await db.run(sql`DROP TABLE \`_about_us_page_v_version_areas_of_expertise_items\`;`)
  await db.run(sql`DROP TABLE \`_about_us_page_v\`;`)
  await db.run(sql`DROP TABLE \`our_expertise_page_hero_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`our_expertise_page_regional_engagements_regions\`;`)
  await db.run(sql`DROP TABLE \`our_expertise_page_regional_work_items\`;`)
  await db.run(sql`DROP TABLE \`our_expertise_page_why_health_strat_items\`;`)
  await db.run(sql`DROP TABLE \`our_expertise_page\`;`)
  await db.run(sql`DROP TABLE \`_our_expertise_page_v_version_hero_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_our_expertise_page_v_version_regional_engagements_regions\`;`)
  await db.run(sql`DROP TABLE \`_our_expertise_page_v_version_regional_work_items\`;`)
  await db.run(sql`DROP TABLE \`_our_expertise_page_v_version_why_health_strat_items\`;`)
  await db.run(sql`DROP TABLE \`_our_expertise_page_v\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`svc_strategy\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v_version_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`_svc_strategy_v\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`svc_clinical\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v_version_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`_svc_clinical_v\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`svc_nursing\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v_version_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`_svc_nursing_v\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`svc_innovation\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v_version_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`_svc_innovation_v\`;`)
  await db.run(sql`DROP TABLE \`svc_education_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_education_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`svc_education_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`svc_education_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`svc_education_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`svc_education_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`svc_education_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`svc_education_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`svc_education_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`svc_education_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`svc_education\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_service_introduction_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_key_strengths_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_achievements_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_expertise_cards_items_includes\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_expertise_cards_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_approach_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_approach_principles\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_who_we_work_with_audience_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_why_health_strat_reason_items\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v_version_strategic_outcomes_outcomes\`;`)
  await db.run(sql`DROP TABLE \`_svc_education_v\`;`)
  await db.run(sql`DROP TABLE \`contact_us_page\`;`)
  await db.run(sql`DROP TABLE \`_contact_us_page_v\`;`)
}
