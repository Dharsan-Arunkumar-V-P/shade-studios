import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('owner');
  CREATE TYPE "public"."enum_portfolio_category" AS ENUM('UI/UX Design', 'Product Design', 'Branding', 'Graphic Design', 'Creative Strategy', 'Development', 'Creative Technology', 'Campaigns', 'Editorial', 'Rotaract Creative Work', 'Digital Art', 'Experiments');
  CREATE TYPE "public"."enum_portfolio_world" AS ENUM('venture', 'artist');
  CREATE TYPE "public"."enum_portfolio_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__portfolio_v_version_category" AS ENUM('UI/UX Design', 'Product Design', 'Branding', 'Graphic Design', 'Creative Strategy', 'Development', 'Creative Technology', 'Campaigns', 'Editorial', 'Rotaract Creative Work', 'Digital Art', 'Experiments');
  CREATE TYPE "public"."enum__portfolio_v_version_world" AS ENUM('venture', 'artist');
  CREATE TYPE "public"."enum__portfolio_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_music_release_type" AS ENUM('single', 'ep', 'album', 'other');
  CREATE TYPE "public"."enum_music_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__music_v_version_release_type" AS ENUM('single', 'ep', 'album', 'other');
  CREATE TYPE "public"."enum__music_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_artwork_category" AS ENUM('Digital Illustration', 'Experimental Artwork', 'Graphic Composition', 'Photography', 'Poster', 'Visual Experiment', 'Other');
  CREATE TYPE "public"."enum_artwork_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__artwork_v_version_category" AS ENUM('Digital Illustration', 'Experimental Artwork', 'Graphic Composition', 'Photography', 'Poster', 'Visual Experiment', 'Other');
  CREATE TYPE "public"."enum__artwork_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_videos_category" AS ENUM('Music Video', 'Promotional Video', 'Interview', 'Creative Process', 'Project Showcase', 'Other');
  CREATE TYPE "public"."enum_videos_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__videos_v_version_category" AS ENUM('Music Video', 'Promotional Video', 'Interview', 'Creative Process', 'Project Showcase', 'Other');
  CREATE TYPE "public"."enum__videos_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_documents_category" AS ENUM('resume', 'portfolio', 'project', 'other');
  CREATE TYPE "public"."enum_documents_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__documents_v_version_category" AS ENUM('resume', 'portfolio', 'project', 'other');
  CREATE TYPE "public"."enum__documents_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_media_media_category" AS ENUM('image', 'document', 'audio', 'video');
  CREATE TYPE "public"."enum_media_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__media_v_version_media_category" AS ENUM('image', 'document', 'audio', 'video');
  CREATE TYPE "public"."enum__media_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_website_settings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__website_settings_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"google_subject" varchar,
  	"role" "enum_users_role" DEFAULT 'owner' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "admin_sessions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"token_hash" varchar NOT NULL,
  	"user_id" integer NOT NULL,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "portfolio_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tool" varchar
  );
  
  CREATE TABLE "portfolio" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"slug" varchar,
  	"short_description" varchar,
  	"full_description" varchar,
  	"problem" varchar,
  	"research_and_discovery" varchar,
  	"design_process" varchar,
  	"key_decisions" varchar,
  	"final_solution" varchar,
  	"outcomes" varchar,
  	"learnings" varchar,
  	"category" "enum_portfolio_category",
  	"world" "enum_portfolio_world" DEFAULT 'venture',
  	"cover_image_id" integer,
  	"role" varchar,
  	"timeline" varchar,
  	"year" numeric,
  	"external_project_u_r_l" varchar,
  	"related_you_tube_u_r_l" varchar,
  	"related_instagram_u_r_l" varchar,
  	"featured" boolean DEFAULT false,
  	"display_order" numeric DEFAULT 0,
  	"archived" boolean DEFAULT false,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_portfolio_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "portfolio_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_portfolio_v_version_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tool" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_portfolio_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_short_description" varchar,
  	"version_full_description" varchar,
  	"version_problem" varchar,
  	"version_research_and_discovery" varchar,
  	"version_design_process" varchar,
  	"version_key_decisions" varchar,
  	"version_final_solution" varchar,
  	"version_outcomes" varchar,
  	"version_learnings" varchar,
  	"version_category" "enum__portfolio_v_version_category",
  	"version_world" "enum__portfolio_v_version_world" DEFAULT 'venture',
  	"version_cover_image_id" integer,
  	"version_role" varchar,
  	"version_timeline" varchar,
  	"version_year" numeric,
  	"version_external_project_u_r_l" varchar,
  	"version_related_you_tube_u_r_l" varchar,
  	"version_related_instagram_u_r_l" varchar,
  	"version_featured" boolean DEFAULT false,
  	"version_display_order" numeric DEFAULT 0,
  	"version_archived" boolean DEFAULT false,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__portfolio_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_portfolio_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "music_tracks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"audio_file_id" integer,
  	"audio_u_r_l" varchar,
  	"duration" varchar
  );
  
  CREATE TABLE "music" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"slug" varchar,
  	"release_type" "enum_music_release_type",
  	"cover_artwork_id" integer,
  	"release_date" timestamp(3) with time zone,
  	"description" varchar,
  	"spotify_u_r_l" varchar,
  	"apple_music_u_r_l" varchar,
  	"youtube_u_r_l" varchar,
  	"sound_cloud_u_r_l" varchar,
  	"featured" boolean DEFAULT false,
  	"display_order" numeric DEFAULT 0,
  	"archived" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_music_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_music_v_version_tracks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"audio_file_id" integer,
  	"audio_u_r_l" varchar,
  	"duration" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_music_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_release_type" "enum__music_v_version_release_type",
  	"version_cover_artwork_id" integer,
  	"version_release_date" timestamp(3) with time zone,
  	"version_description" varchar,
  	"version_spotify_u_r_l" varchar,
  	"version_apple_music_u_r_l" varchar,
  	"version_youtube_u_r_l" varchar,
  	"version_sound_cloud_u_r_l" varchar,
  	"version_featured" boolean DEFAULT false,
  	"version_display_order" numeric DEFAULT 0,
  	"version_archived" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__music_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "artwork" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"slug" varchar,
  	"image_id" integer,
  	"description" varchar,
  	"category" "enum_artwork_category",
  	"creation_date" timestamp(3) with time zone,
  	"instagram_post_u_r_l" varchar,
  	"instagram_reel_u_r_l" varchar,
  	"instagram_embed" boolean DEFAULT false,
  	"external_portfolio_u_r_l" varchar,
  	"instagram_caption" varchar,
  	"featured" boolean DEFAULT false,
  	"display_order" numeric DEFAULT 0,
  	"archived" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_artwork_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "artwork_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_artwork_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_image_id" integer,
  	"version_description" varchar,
  	"version_category" "enum__artwork_v_version_category",
  	"version_creation_date" timestamp(3) with time zone,
  	"version_instagram_post_u_r_l" varchar,
  	"version_instagram_reel_u_r_l" varchar,
  	"version_instagram_embed" boolean DEFAULT false,
  	"version_external_portfolio_u_r_l" varchar,
  	"version_instagram_caption" varchar,
  	"version_featured" boolean DEFAULT false,
  	"version_display_order" numeric DEFAULT 0,
  	"version_archived" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__artwork_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_artwork_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "videos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"description" varchar,
  	"youtube_u_r_l" varchar,
  	"youtube_video_i_d" varchar,
  	"thumbnail_id" integer,
  	"category" "enum_videos_category",
  	"featured" boolean DEFAULT false,
  	"display_order" numeric DEFAULT 0,
  	"archived" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_videos_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_videos_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_youtube_u_r_l" varchar,
  	"version_youtube_video_i_d" varchar,
  	"version_thumbnail_id" integer,
  	"version_category" "enum__videos_v_version_category",
  	"version_featured" boolean DEFAULT false,
  	"version_display_order" numeric DEFAULT 0,
  	"version_archived" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__videos_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"category" "enum_documents_category",
  	"revision_date" timestamp(3) with time zone,
  	"current_version" boolean DEFAULT false,
  	"public_download" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_documents_status" DEFAULT 'draft',
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "_documents_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_category" "enum__documents_v_version_category",
  	"version_revision_date" timestamp(3) with time zone,
  	"version_current_version" boolean DEFAULT false,
  	"version_public_download" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__documents_v_version_status" DEFAULT 'draft',
  	"version_url" varchar,
  	"version_thumbnail_u_r_l" varchar,
  	"version_filename" varchar,
  	"version_mime_type" varchar,
  	"version_filesize" numeric,
  	"version_width" numeric,
  	"version_height" numeric,
  	"version_focal_x" numeric,
  	"version_focal_y" numeric,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"caption" varchar,
  	"media_category" "enum_media_media_category" DEFAULT 'image',
  	"description" varchar,
  	"asset_key" varchar,
  	"uploaded_date" timestamp(3) with time zone,
  	"is_public" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_media_status" DEFAULT 'draft',
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_social_url" varchar,
  	"sizes_social_width" numeric,
  	"sizes_social_height" numeric,
  	"sizes_social_mime_type" varchar,
  	"sizes_social_filesize" numeric,
  	"sizes_social_filename" varchar
  );
  
  CREATE TABLE "_media_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_alt" varchar,
  	"version_caption" varchar,
  	"version_media_category" "enum__media_v_version_media_category" DEFAULT 'image',
  	"version_description" varchar,
  	"version_asset_key" varchar,
  	"version_uploaded_date" timestamp(3) with time zone,
  	"version_is_public" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__media_v_version_status" DEFAULT 'draft',
  	"version_url" varchar,
  	"version_thumbnail_u_r_l" varchar,
  	"version_filename" varchar,
  	"version_mime_type" varchar,
  	"version_filesize" numeric,
  	"version_width" numeric,
  	"version_height" numeric,
  	"version_focal_x" numeric,
  	"version_focal_y" numeric,
  	"version_sizes_thumbnail_url" varchar,
  	"version_sizes_thumbnail_width" numeric,
  	"version_sizes_thumbnail_height" numeric,
  	"version_sizes_thumbnail_mime_type" varchar,
  	"version_sizes_thumbnail_filesize" numeric,
  	"version_sizes_thumbnail_filename" varchar,
  	"version_sizes_social_url" varchar,
  	"version_sizes_social_width" numeric,
  	"version_sizes_social_height" numeric,
  	"version_sizes_social_mime_type" varchar,
  	"version_sizes_social_filesize" numeric,
  	"version_sizes_social_filename" varchar,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"admin_sessions_id" integer,
  	"portfolio_id" integer,
  	"music_id" integer,
  	"artwork_id" integer,
  	"videos_id" integer,
  	"documents_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "website_settings_contact_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "website_settings_venture_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "website_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"homepage_hero_heading" varchar DEFAULT 'DHARSAN.',
  	"homepage_hero_position" varchar DEFAULT 'Graphic Design × Branding × Creative Strategy',
  	"homepage_hero_introduction" varchar DEFAULT 'I turn complex ideas into clear, meaningful digital experiences.',
  	"homepage_hero_body" varchar DEFAULT 'I’m Dharsan, known as Shade — a creative strategist and designer exploring the intersection of human experiences, design and technology.',
  	"homepage_selected_work_heading" varchar DEFAULT 'Thinking made tangible.',
  	"homepage_selected_work_description" varchar DEFAULT 'A selection of work across strategy, product design and technology.',
  	"homepage_venture_introduction" varchar,
  	"homepage_artist_introduction" varchar,
  	"homepage_profile_image_id" integer,
  	"homepage_resume_document_id" integer,
  	"contact_page_heading_lead" varchar DEFAULT 'Have a brief?',
  	"contact_page_heading_emphasis" varchar DEFAULT 'Let’s make it matter.',
  	"contact_page_introduction" varchar DEFAULT 'For graphic design, branding, campaigns, creative direction or a collaboration, get in touch directly.',
  	"contact_privacy_note" varchar DEFAULT 'Prefer a direct conversation? WhatsApp is available, alongside the professional design, digital art and music channels.',
  	"contact_email" varchar,
  	"contact_whatsapp_number" varchar,
  	"contact_instagram_u_r_l" varchar,
  	"contact_youtube_channel_u_r_l" varchar,
  	"contact_spotify_artist_u_r_l" varchar,
  	"about_page_heading_lead" varchar DEFAULT 'Design is how',
  	"about_page_heading_emphasis" varchar DEFAULT 'ideas become visible.',
  	"about_biography" varchar,
  	"about_homepage_teaser" varchar,
  	"about_creative_philosophy" varchar,
  	"about_resume_document_id" integer,
  	"work_page_heading_lead" varchar DEFAULT 'Ideas, given',
  	"work_page_heading_emphasis" varchar DEFAULT 'a visual language.',
  	"work_page_introduction" varchar DEFAULT 'Brand identities, advertising creatives, campaigns, publications and digital products. Explore the thinking and craft behind each project.',
  	"venture_page_heading_lead" varchar DEFAULT 'Make the complex',
  	"venture_page_heading_emphasis" varchar DEFAULT 'make sense.',
  	"venture_page_introduction" varchar DEFAULT 'Professional practice, products and entrepreneurial ideas—shaped through creative strategy, product design and technology.',
  	"venture_shade_studios_positioning" varchar DEFAULT 'We make businesses make sense.',
  	"venture_shade_studios_description" varchar DEFAULT 'A strategy-led creative technology studio connecting strategy, information, experience and digital systems.',
  	"venture_caretaker_description" varchar DEFAULT 'A personal AI assistant concept designed to help people interact with and manage their computer workflows. The concept is in development; no unimplemented capabilities are implied.',
  	"venture_caretaker_status" varchar DEFAULT 'Concept / in development',
  	"venture_caretaker_u_r_l" varchar,
  	"venture_future_ventures_note" varchar,
  	"artist_page_heading_first_line" varchar DEFAULT 'A space for sound,',
  	"artist_page_heading_second_line" varchar DEFAULT 'image and',
  	"artist_page_heading_emphasis" varchar DEFAULT 'curiosity.',
  	"artist_introduction" varchar,
  	"artist_philosophy" varchar,
  	"seo_site_name" varchar DEFAULT 'Shade — Personal Portfolio & Creative Universe',
  	"seo_site_title" varchar DEFAULT 'Dharsan ‘Shade’ — Creative Strategy × Product Design × Technology',
  	"seo_site_description" varchar DEFAULT 'The portfolio of Dharsan ‘Shade’ — graphic designer, digital artist and creative strategist working across branding, campaigns, publications and digital experiences.',
  	"seo_social_image_id" integer,
  	"footer_content" varchar DEFAULT 'Creative Strategy × Product Design × Technology.',
  	"_status" "enum_website_settings_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "website_settings_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"portfolio_id" integer,
  	"music_id" integer,
  	"artwork_id" integer,
  	"videos_id" integer
  );
  
  CREATE TABLE "_website_settings_v_version_contact_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_website_settings_v_version_venture_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_website_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_homepage_hero_heading" varchar DEFAULT 'DHARSAN.',
  	"version_homepage_hero_position" varchar DEFAULT 'Graphic Design × Branding × Creative Strategy',
  	"version_homepage_hero_introduction" varchar DEFAULT 'I turn complex ideas into clear, meaningful digital experiences.',
  	"version_homepage_hero_body" varchar DEFAULT 'I’m Dharsan, known as Shade — a creative strategist and designer exploring the intersection of human experiences, design and technology.',
  	"version_homepage_selected_work_heading" varchar DEFAULT 'Thinking made tangible.',
  	"version_homepage_selected_work_description" varchar DEFAULT 'A selection of work across strategy, product design and technology.',
  	"version_homepage_venture_introduction" varchar,
  	"version_homepage_artist_introduction" varchar,
  	"version_homepage_profile_image_id" integer,
  	"version_homepage_resume_document_id" integer,
  	"version_contact_page_heading_lead" varchar DEFAULT 'Have a brief?',
  	"version_contact_page_heading_emphasis" varchar DEFAULT 'Let’s make it matter.',
  	"version_contact_page_introduction" varchar DEFAULT 'For graphic design, branding, campaigns, creative direction or a collaboration, get in touch directly.',
  	"version_contact_privacy_note" varchar DEFAULT 'Prefer a direct conversation? WhatsApp is available, alongside the professional design, digital art and music channels.',
  	"version_contact_email" varchar,
  	"version_contact_whatsapp_number" varchar,
  	"version_contact_instagram_u_r_l" varchar,
  	"version_contact_youtube_channel_u_r_l" varchar,
  	"version_contact_spotify_artist_u_r_l" varchar,
  	"version_about_page_heading_lead" varchar DEFAULT 'Design is how',
  	"version_about_page_heading_emphasis" varchar DEFAULT 'ideas become visible.',
  	"version_about_biography" varchar,
  	"version_about_homepage_teaser" varchar,
  	"version_about_creative_philosophy" varchar,
  	"version_about_resume_document_id" integer,
  	"version_work_page_heading_lead" varchar DEFAULT 'Ideas, given',
  	"version_work_page_heading_emphasis" varchar DEFAULT 'a visual language.',
  	"version_work_page_introduction" varchar DEFAULT 'Brand identities, advertising creatives, campaigns, publications and digital products. Explore the thinking and craft behind each project.',
  	"version_venture_page_heading_lead" varchar DEFAULT 'Make the complex',
  	"version_venture_page_heading_emphasis" varchar DEFAULT 'make sense.',
  	"version_venture_page_introduction" varchar DEFAULT 'Professional practice, products and entrepreneurial ideas—shaped through creative strategy, product design and technology.',
  	"version_venture_shade_studios_positioning" varchar DEFAULT 'We make businesses make sense.',
  	"version_venture_shade_studios_description" varchar DEFAULT 'A strategy-led creative technology studio connecting strategy, information, experience and digital systems.',
  	"version_venture_caretaker_description" varchar DEFAULT 'A personal AI assistant concept designed to help people interact with and manage their computer workflows. The concept is in development; no unimplemented capabilities are implied.',
  	"version_venture_caretaker_status" varchar DEFAULT 'Concept / in development',
  	"version_venture_caretaker_u_r_l" varchar,
  	"version_venture_future_ventures_note" varchar,
  	"version_artist_page_heading_first_line" varchar DEFAULT 'A space for sound,',
  	"version_artist_page_heading_second_line" varchar DEFAULT 'image and',
  	"version_artist_page_heading_emphasis" varchar DEFAULT 'curiosity.',
  	"version_artist_introduction" varchar,
  	"version_artist_philosophy" varchar,
  	"version_seo_site_name" varchar DEFAULT 'Shade — Personal Portfolio & Creative Universe',
  	"version_seo_site_title" varchar DEFAULT 'Dharsan ‘Shade’ — Creative Strategy × Product Design × Technology',
  	"version_seo_site_description" varchar DEFAULT 'The portfolio of Dharsan ‘Shade’ — graphic designer, digital artist and creative strategist working across branding, campaigns, publications and digital experiences.',
  	"version_seo_social_image_id" integer,
  	"version_footer_content" varchar DEFAULT 'Creative Strategy × Product Design × Technology.',
  	"version__status" "enum__website_settings_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_website_settings_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"portfolio_id" integer,
  	"music_id" integer,
  	"artwork_id" integer,
  	"videos_id" integer
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admin_sessions" ADD CONSTRAINT "admin_sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "portfolio_tools" ADD CONSTRAINT "portfolio_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."portfolio"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio" ADD CONSTRAINT "portfolio_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "portfolio_rels" ADD CONSTRAINT "portfolio_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."portfolio"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "portfolio_rels" ADD CONSTRAINT "portfolio_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_portfolio_v_version_tools" ADD CONSTRAINT "_portfolio_v_version_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_portfolio_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_portfolio_v" ADD CONSTRAINT "_portfolio_v_parent_id_portfolio_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."portfolio"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_portfolio_v" ADD CONSTRAINT "_portfolio_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_portfolio_v_rels" ADD CONSTRAINT "_portfolio_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_portfolio_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_portfolio_v_rels" ADD CONSTRAINT "_portfolio_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "music_tracks" ADD CONSTRAINT "music_tracks_audio_file_id_media_id_fk" FOREIGN KEY ("audio_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "music_tracks" ADD CONSTRAINT "music_tracks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."music"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "music" ADD CONSTRAINT "music_cover_artwork_id_media_id_fk" FOREIGN KEY ("cover_artwork_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_music_v_version_tracks" ADD CONSTRAINT "_music_v_version_tracks_audio_file_id_media_id_fk" FOREIGN KEY ("audio_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_music_v_version_tracks" ADD CONSTRAINT "_music_v_version_tracks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_music_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_music_v" ADD CONSTRAINT "_music_v_parent_id_music_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."music"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_music_v" ADD CONSTRAINT "_music_v_version_cover_artwork_id_media_id_fk" FOREIGN KEY ("version_cover_artwork_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artwork" ADD CONSTRAINT "artwork_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artwork_rels" ADD CONSTRAINT "artwork_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."artwork"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artwork_rels" ADD CONSTRAINT "artwork_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_artwork_v" ADD CONSTRAINT "_artwork_v_parent_id_artwork_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."artwork"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_artwork_v" ADD CONSTRAINT "_artwork_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_artwork_v_rels" ADD CONSTRAINT "_artwork_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_artwork_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_artwork_v_rels" ADD CONSTRAINT "_artwork_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "videos" ADD CONSTRAINT "videos_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_videos_v" ADD CONSTRAINT "_videos_v_parent_id_videos_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."videos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_videos_v" ADD CONSTRAINT "_videos_v_version_thumbnail_id_media_id_fk" FOREIGN KEY ("version_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_documents_v" ADD CONSTRAINT "_documents_v_parent_id_documents_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_parent_id_media_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_admin_sessions_fk" FOREIGN KEY ("admin_sessions_id") REFERENCES "public"."admin_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_portfolio_fk" FOREIGN KEY ("portfolio_id") REFERENCES "public"."portfolio"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_music_fk" FOREIGN KEY ("music_id") REFERENCES "public"."music"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_artwork_fk" FOREIGN KEY ("artwork_id") REFERENCES "public"."artwork"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_videos_fk" FOREIGN KEY ("videos_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_settings_contact_social_links" ADD CONSTRAINT "website_settings_contact_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."website_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_settings_venture_capabilities" ADD CONSTRAINT "website_settings_venture_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."website_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_homepage_profile_image_id_media_id_fk" FOREIGN KEY ("homepage_profile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_homepage_resume_document_id_documents_id_fk" FOREIGN KEY ("homepage_resume_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_about_resume_document_id_documents_id_fk" FOREIGN KEY ("about_resume_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_seo_social_image_id_media_id_fk" FOREIGN KEY ("seo_social_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "website_settings_rels" ADD CONSTRAINT "website_settings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."website_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_settings_rels" ADD CONSTRAINT "website_settings_rels_portfolio_fk" FOREIGN KEY ("portfolio_id") REFERENCES "public"."portfolio"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_settings_rels" ADD CONSTRAINT "website_settings_rels_music_fk" FOREIGN KEY ("music_id") REFERENCES "public"."music"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_settings_rels" ADD CONSTRAINT "website_settings_rels_artwork_fk" FOREIGN KEY ("artwork_id") REFERENCES "public"."artwork"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_settings_rels" ADD CONSTRAINT "website_settings_rels_videos_fk" FOREIGN KEY ("videos_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_settings_v_version_contact_social_links" ADD CONSTRAINT "_website_settings_v_version_contact_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_website_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_settings_v_version_venture_capabilities" ADD CONSTRAINT "_website_settings_v_version_venture_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_website_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_settings_v" ADD CONSTRAINT "_website_settings_v_version_homepage_profile_image_id_media_id_fk" FOREIGN KEY ("version_homepage_profile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_website_settings_v" ADD CONSTRAINT "_website_settings_v_version_homepage_resume_document_id_documents_id_fk" FOREIGN KEY ("version_homepage_resume_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_website_settings_v" ADD CONSTRAINT "_website_settings_v_version_about_resume_document_id_documents_id_fk" FOREIGN KEY ("version_about_resume_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_website_settings_v" ADD CONSTRAINT "_website_settings_v_version_seo_social_image_id_media_id_fk" FOREIGN KEY ("version_seo_social_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_website_settings_v_rels" ADD CONSTRAINT "_website_settings_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_website_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_settings_v_rels" ADD CONSTRAINT "_website_settings_v_rels_portfolio_fk" FOREIGN KEY ("portfolio_id") REFERENCES "public"."portfolio"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_settings_v_rels" ADD CONSTRAINT "_website_settings_v_rels_music_fk" FOREIGN KEY ("music_id") REFERENCES "public"."music"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_settings_v_rels" ADD CONSTRAINT "_website_settings_v_rels_artwork_fk" FOREIGN KEY ("artwork_id") REFERENCES "public"."artwork"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_website_settings_v_rels" ADD CONSTRAINT "_website_settings_v_rels_videos_fk" FOREIGN KEY ("videos_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "users_google_subject_idx" ON "users" USING btree ("google_subject");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "admin_sessions_token_hash_idx" ON "admin_sessions" USING btree ("token_hash");
  CREATE INDEX "admin_sessions_user_idx" ON "admin_sessions" USING btree ("user_id");
  CREATE INDEX "admin_sessions_expires_at_idx" ON "admin_sessions" USING btree ("expires_at");
  CREATE INDEX "admin_sessions_updated_at_idx" ON "admin_sessions" USING btree ("updated_at");
  CREATE INDEX "admin_sessions_created_at_idx" ON "admin_sessions" USING btree ("created_at");
  CREATE INDEX "portfolio_tools_order_idx" ON "portfolio_tools" USING btree ("_order");
  CREATE INDEX "portfolio_tools_parent_id_idx" ON "portfolio_tools" USING btree ("_parent_id");
  CREATE INDEX "portfolio__order_idx" ON "portfolio" USING btree ("_order");
  CREATE UNIQUE INDEX "portfolio_slug_idx" ON "portfolio" USING btree ("slug");
  CREATE INDEX "portfolio_cover_image_idx" ON "portfolio" USING btree ("cover_image_id");
  CREATE INDEX "portfolio_updated_at_idx" ON "portfolio" USING btree ("updated_at");
  CREATE INDEX "portfolio_created_at_idx" ON "portfolio" USING btree ("created_at");
  CREATE INDEX "portfolio_deleted_at_idx" ON "portfolio" USING btree ("deleted_at");
  CREATE INDEX "portfolio__status_idx" ON "portfolio" USING btree ("_status");
  CREATE INDEX "portfolio_rels_order_idx" ON "portfolio_rels" USING btree ("order");
  CREATE INDEX "portfolio_rels_parent_idx" ON "portfolio_rels" USING btree ("parent_id");
  CREATE INDEX "portfolio_rels_path_idx" ON "portfolio_rels" USING btree ("path");
  CREATE INDEX "portfolio_rels_media_id_idx" ON "portfolio_rels" USING btree ("media_id");
  CREATE INDEX "_portfolio_v_version_tools_order_idx" ON "_portfolio_v_version_tools" USING btree ("_order");
  CREATE INDEX "_portfolio_v_version_tools_parent_id_idx" ON "_portfolio_v_version_tools" USING btree ("_parent_id");
  CREATE INDEX "_portfolio_v_parent_idx" ON "_portfolio_v" USING btree ("parent_id");
  CREATE INDEX "_portfolio_v_version_version__order_idx" ON "_portfolio_v" USING btree ("version__order");
  CREATE INDEX "_portfolio_v_version_version_slug_idx" ON "_portfolio_v" USING btree ("version_slug");
  CREATE INDEX "_portfolio_v_version_version_cover_image_idx" ON "_portfolio_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_portfolio_v_version_version_updated_at_idx" ON "_portfolio_v" USING btree ("version_updated_at");
  CREATE INDEX "_portfolio_v_version_version_created_at_idx" ON "_portfolio_v" USING btree ("version_created_at");
  CREATE INDEX "_portfolio_v_version_version_deleted_at_idx" ON "_portfolio_v" USING btree ("version_deleted_at");
  CREATE INDEX "_portfolio_v_version_version__status_idx" ON "_portfolio_v" USING btree ("version__status");
  CREATE INDEX "_portfolio_v_created_at_idx" ON "_portfolio_v" USING btree ("created_at");
  CREATE INDEX "_portfolio_v_updated_at_idx" ON "_portfolio_v" USING btree ("updated_at");
  CREATE INDEX "_portfolio_v_latest_idx" ON "_portfolio_v" USING btree ("latest");
  CREATE INDEX "_portfolio_v_rels_order_idx" ON "_portfolio_v_rels" USING btree ("order");
  CREATE INDEX "_portfolio_v_rels_parent_idx" ON "_portfolio_v_rels" USING btree ("parent_id");
  CREATE INDEX "_portfolio_v_rels_path_idx" ON "_portfolio_v_rels" USING btree ("path");
  CREATE INDEX "_portfolio_v_rels_media_id_idx" ON "_portfolio_v_rels" USING btree ("media_id");
  CREATE INDEX "music_tracks_order_idx" ON "music_tracks" USING btree ("_order");
  CREATE INDEX "music_tracks_parent_id_idx" ON "music_tracks" USING btree ("_parent_id");
  CREATE INDEX "music_tracks_audio_file_idx" ON "music_tracks" USING btree ("audio_file_id");
  CREATE INDEX "music__order_idx" ON "music" USING btree ("_order");
  CREATE UNIQUE INDEX "music_slug_idx" ON "music" USING btree ("slug");
  CREATE INDEX "music_cover_artwork_idx" ON "music" USING btree ("cover_artwork_id");
  CREATE INDEX "music_updated_at_idx" ON "music" USING btree ("updated_at");
  CREATE INDEX "music_created_at_idx" ON "music" USING btree ("created_at");
  CREATE INDEX "music_deleted_at_idx" ON "music" USING btree ("deleted_at");
  CREATE INDEX "music__status_idx" ON "music" USING btree ("_status");
  CREATE INDEX "_music_v_version_tracks_order_idx" ON "_music_v_version_tracks" USING btree ("_order");
  CREATE INDEX "_music_v_version_tracks_parent_id_idx" ON "_music_v_version_tracks" USING btree ("_parent_id");
  CREATE INDEX "_music_v_version_tracks_audio_file_idx" ON "_music_v_version_tracks" USING btree ("audio_file_id");
  CREATE INDEX "_music_v_parent_idx" ON "_music_v" USING btree ("parent_id");
  CREATE INDEX "_music_v_version_version__order_idx" ON "_music_v" USING btree ("version__order");
  CREATE INDEX "_music_v_version_version_slug_idx" ON "_music_v" USING btree ("version_slug");
  CREATE INDEX "_music_v_version_version_cover_artwork_idx" ON "_music_v" USING btree ("version_cover_artwork_id");
  CREATE INDEX "_music_v_version_version_updated_at_idx" ON "_music_v" USING btree ("version_updated_at");
  CREATE INDEX "_music_v_version_version_created_at_idx" ON "_music_v" USING btree ("version_created_at");
  CREATE INDEX "_music_v_version_version_deleted_at_idx" ON "_music_v" USING btree ("version_deleted_at");
  CREATE INDEX "_music_v_version_version__status_idx" ON "_music_v" USING btree ("version__status");
  CREATE INDEX "_music_v_created_at_idx" ON "_music_v" USING btree ("created_at");
  CREATE INDEX "_music_v_updated_at_idx" ON "_music_v" USING btree ("updated_at");
  CREATE INDEX "_music_v_latest_idx" ON "_music_v" USING btree ("latest");
  CREATE INDEX "artwork__order_idx" ON "artwork" USING btree ("_order");
  CREATE UNIQUE INDEX "artwork_slug_idx" ON "artwork" USING btree ("slug");
  CREATE INDEX "artwork_image_idx" ON "artwork" USING btree ("image_id");
  CREATE INDEX "artwork_updated_at_idx" ON "artwork" USING btree ("updated_at");
  CREATE INDEX "artwork_created_at_idx" ON "artwork" USING btree ("created_at");
  CREATE INDEX "artwork_deleted_at_idx" ON "artwork" USING btree ("deleted_at");
  CREATE INDEX "artwork__status_idx" ON "artwork" USING btree ("_status");
  CREATE INDEX "artwork_rels_order_idx" ON "artwork_rels" USING btree ("order");
  CREATE INDEX "artwork_rels_parent_idx" ON "artwork_rels" USING btree ("parent_id");
  CREATE INDEX "artwork_rels_path_idx" ON "artwork_rels" USING btree ("path");
  CREATE INDEX "artwork_rels_media_id_idx" ON "artwork_rels" USING btree ("media_id");
  CREATE INDEX "_artwork_v_parent_idx" ON "_artwork_v" USING btree ("parent_id");
  CREATE INDEX "_artwork_v_version_version__order_idx" ON "_artwork_v" USING btree ("version__order");
  CREATE INDEX "_artwork_v_version_version_slug_idx" ON "_artwork_v" USING btree ("version_slug");
  CREATE INDEX "_artwork_v_version_version_image_idx" ON "_artwork_v" USING btree ("version_image_id");
  CREATE INDEX "_artwork_v_version_version_updated_at_idx" ON "_artwork_v" USING btree ("version_updated_at");
  CREATE INDEX "_artwork_v_version_version_created_at_idx" ON "_artwork_v" USING btree ("version_created_at");
  CREATE INDEX "_artwork_v_version_version_deleted_at_idx" ON "_artwork_v" USING btree ("version_deleted_at");
  CREATE INDEX "_artwork_v_version_version__status_idx" ON "_artwork_v" USING btree ("version__status");
  CREATE INDEX "_artwork_v_created_at_idx" ON "_artwork_v" USING btree ("created_at");
  CREATE INDEX "_artwork_v_updated_at_idx" ON "_artwork_v" USING btree ("updated_at");
  CREATE INDEX "_artwork_v_latest_idx" ON "_artwork_v" USING btree ("latest");
  CREATE INDEX "_artwork_v_rels_order_idx" ON "_artwork_v_rels" USING btree ("order");
  CREATE INDEX "_artwork_v_rels_parent_idx" ON "_artwork_v_rels" USING btree ("parent_id");
  CREATE INDEX "_artwork_v_rels_path_idx" ON "_artwork_v_rels" USING btree ("path");
  CREATE INDEX "_artwork_v_rels_media_id_idx" ON "_artwork_v_rels" USING btree ("media_id");
  CREATE INDEX "videos__order_idx" ON "videos" USING btree ("_order");
  CREATE INDEX "videos_thumbnail_idx" ON "videos" USING btree ("thumbnail_id");
  CREATE INDEX "videos_updated_at_idx" ON "videos" USING btree ("updated_at");
  CREATE INDEX "videos_created_at_idx" ON "videos" USING btree ("created_at");
  CREATE INDEX "videos_deleted_at_idx" ON "videos" USING btree ("deleted_at");
  CREATE INDEX "videos__status_idx" ON "videos" USING btree ("_status");
  CREATE INDEX "_videos_v_parent_idx" ON "_videos_v" USING btree ("parent_id");
  CREATE INDEX "_videos_v_version_version__order_idx" ON "_videos_v" USING btree ("version__order");
  CREATE INDEX "_videos_v_version_version_thumbnail_idx" ON "_videos_v" USING btree ("version_thumbnail_id");
  CREATE INDEX "_videos_v_version_version_updated_at_idx" ON "_videos_v" USING btree ("version_updated_at");
  CREATE INDEX "_videos_v_version_version_created_at_idx" ON "_videos_v" USING btree ("version_created_at");
  CREATE INDEX "_videos_v_version_version_deleted_at_idx" ON "_videos_v" USING btree ("version_deleted_at");
  CREATE INDEX "_videos_v_version_version__status_idx" ON "_videos_v" USING btree ("version__status");
  CREATE INDEX "_videos_v_created_at_idx" ON "_videos_v" USING btree ("created_at");
  CREATE INDEX "_videos_v_updated_at_idx" ON "_videos_v" USING btree ("updated_at");
  CREATE INDEX "_videos_v_latest_idx" ON "_videos_v" USING btree ("latest");
  CREATE INDEX "documents_updated_at_idx" ON "documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "documents" USING btree ("created_at");
  CREATE INDEX "documents_deleted_at_idx" ON "documents" USING btree ("deleted_at");
  CREATE INDEX "documents__status_idx" ON "documents" USING btree ("_status");
  CREATE UNIQUE INDEX "documents_filename_idx" ON "documents" USING btree ("filename");
  CREATE INDEX "_documents_v_parent_idx" ON "_documents_v" USING btree ("parent_id");
  CREATE INDEX "_documents_v_version_version_updated_at_idx" ON "_documents_v" USING btree ("version_updated_at");
  CREATE INDEX "_documents_v_version_version_created_at_idx" ON "_documents_v" USING btree ("version_created_at");
  CREATE INDEX "_documents_v_version_version_deleted_at_idx" ON "_documents_v" USING btree ("version_deleted_at");
  CREATE INDEX "_documents_v_version_version__status_idx" ON "_documents_v" USING btree ("version__status");
  CREATE INDEX "_documents_v_version_version_filename_idx" ON "_documents_v" USING btree ("version_filename");
  CREATE INDEX "_documents_v_created_at_idx" ON "_documents_v" USING btree ("created_at");
  CREATE INDEX "_documents_v_updated_at_idx" ON "_documents_v" USING btree ("updated_at");
  CREATE INDEX "_documents_v_latest_idx" ON "_documents_v" USING btree ("latest");
  CREATE UNIQUE INDEX "media_asset_key_idx" ON "media" USING btree ("asset_key");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE INDEX "media__status_idx" ON "media" USING btree ("_status");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_social_sizes_social_filename_idx" ON "media" USING btree ("sizes_social_filename");
  CREATE INDEX "_media_v_parent_idx" ON "_media_v" USING btree ("parent_id");
  CREATE INDEX "_media_v_version_version_asset_key_idx" ON "_media_v" USING btree ("version_asset_key");
  CREATE INDEX "_media_v_version_version_updated_at_idx" ON "_media_v" USING btree ("version_updated_at");
  CREATE INDEX "_media_v_version_version_created_at_idx" ON "_media_v" USING btree ("version_created_at");
  CREATE INDEX "_media_v_version_version__status_idx" ON "_media_v" USING btree ("version__status");
  CREATE INDEX "_media_v_version_version_filename_idx" ON "_media_v" USING btree ("version_filename");
  CREATE INDEX "_media_v_version_sizes_thumbnail_version_sizes_thumbnail_idx" ON "_media_v" USING btree ("version_sizes_thumbnail_filename");
  CREATE INDEX "_media_v_version_sizes_social_version_sizes_social_filen_idx" ON "_media_v" USING btree ("version_sizes_social_filename");
  CREATE INDEX "_media_v_created_at_idx" ON "_media_v" USING btree ("created_at");
  CREATE INDEX "_media_v_updated_at_idx" ON "_media_v" USING btree ("updated_at");
  CREATE INDEX "_media_v_latest_idx" ON "_media_v" USING btree ("latest");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_admin_sessions_id_idx" ON "payload_locked_documents_rels" USING btree ("admin_sessions_id");
  CREATE INDEX "payload_locked_documents_rels_portfolio_id_idx" ON "payload_locked_documents_rels" USING btree ("portfolio_id");
  CREATE INDEX "payload_locked_documents_rels_music_id_idx" ON "payload_locked_documents_rels" USING btree ("music_id");
  CREATE INDEX "payload_locked_documents_rels_artwork_id_idx" ON "payload_locked_documents_rels" USING btree ("artwork_id");
  CREATE INDEX "payload_locked_documents_rels_videos_id_idx" ON "payload_locked_documents_rels" USING btree ("videos_id");
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("documents_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "website_settings_contact_social_links_order_idx" ON "website_settings_contact_social_links" USING btree ("_order");
  CREATE INDEX "website_settings_contact_social_links_parent_id_idx" ON "website_settings_contact_social_links" USING btree ("_parent_id");
  CREATE INDEX "website_settings_venture_capabilities_order_idx" ON "website_settings_venture_capabilities" USING btree ("_order");
  CREATE INDEX "website_settings_venture_capabilities_parent_id_idx" ON "website_settings_venture_capabilities" USING btree ("_parent_id");
  CREATE INDEX "website_settings_homepage_homepage_profile_image_idx" ON "website_settings" USING btree ("homepage_profile_image_id");
  CREATE INDEX "website_settings_homepage_homepage_resume_document_idx" ON "website_settings" USING btree ("homepage_resume_document_id");
  CREATE INDEX "website_settings_about_about_resume_document_idx" ON "website_settings" USING btree ("about_resume_document_id");
  CREATE INDEX "website_settings_seo_seo_social_image_idx" ON "website_settings" USING btree ("seo_social_image_id");
  CREATE INDEX "website_settings__status_idx" ON "website_settings" USING btree ("_status");
  CREATE INDEX "website_settings_rels_order_idx" ON "website_settings_rels" USING btree ("order");
  CREATE INDEX "website_settings_rels_parent_idx" ON "website_settings_rels" USING btree ("parent_id");
  CREATE INDEX "website_settings_rels_path_idx" ON "website_settings_rels" USING btree ("path");
  CREATE INDEX "website_settings_rels_portfolio_id_idx" ON "website_settings_rels" USING btree ("portfolio_id");
  CREATE INDEX "website_settings_rels_music_id_idx" ON "website_settings_rels" USING btree ("music_id");
  CREATE INDEX "website_settings_rels_artwork_id_idx" ON "website_settings_rels" USING btree ("artwork_id");
  CREATE INDEX "website_settings_rels_videos_id_idx" ON "website_settings_rels" USING btree ("videos_id");
  CREATE INDEX "_website_settings_v_version_contact_social_links_order_idx" ON "_website_settings_v_version_contact_social_links" USING btree ("_order");
  CREATE INDEX "_website_settings_v_version_contact_social_links_parent_id_idx" ON "_website_settings_v_version_contact_social_links" USING btree ("_parent_id");
  CREATE INDEX "_website_settings_v_version_venture_capabilities_order_idx" ON "_website_settings_v_version_venture_capabilities" USING btree ("_order");
  CREATE INDEX "_website_settings_v_version_venture_capabilities_parent_id_idx" ON "_website_settings_v_version_venture_capabilities" USING btree ("_parent_id");
  CREATE INDEX "_website_settings_v_version_homepage_version_homepage_pr_idx" ON "_website_settings_v" USING btree ("version_homepage_profile_image_id");
  CREATE INDEX "_website_settings_v_version_homepage_version_homepage_re_idx" ON "_website_settings_v" USING btree ("version_homepage_resume_document_id");
  CREATE INDEX "_website_settings_v_version_about_version_about_resume_d_idx" ON "_website_settings_v" USING btree ("version_about_resume_document_id");
  CREATE INDEX "_website_settings_v_version_seo_version_seo_social_image_idx" ON "_website_settings_v" USING btree ("version_seo_social_image_id");
  CREATE INDEX "_website_settings_v_version_version__status_idx" ON "_website_settings_v" USING btree ("version__status");
  CREATE INDEX "_website_settings_v_created_at_idx" ON "_website_settings_v" USING btree ("created_at");
  CREATE INDEX "_website_settings_v_updated_at_idx" ON "_website_settings_v" USING btree ("updated_at");
  CREATE INDEX "_website_settings_v_latest_idx" ON "_website_settings_v" USING btree ("latest");
  CREATE INDEX "_website_settings_v_rels_order_idx" ON "_website_settings_v_rels" USING btree ("order");
  CREATE INDEX "_website_settings_v_rels_parent_idx" ON "_website_settings_v_rels" USING btree ("parent_id");
  CREATE INDEX "_website_settings_v_rels_path_idx" ON "_website_settings_v_rels" USING btree ("path");
  CREATE INDEX "_website_settings_v_rels_portfolio_id_idx" ON "_website_settings_v_rels" USING btree ("portfolio_id");
  CREATE INDEX "_website_settings_v_rels_music_id_idx" ON "_website_settings_v_rels" USING btree ("music_id");
  CREATE INDEX "_website_settings_v_rels_artwork_id_idx" ON "_website_settings_v_rels" USING btree ("artwork_id");
  CREATE INDEX "_website_settings_v_rels_videos_id_idx" ON "_website_settings_v_rels" USING btree ("videos_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "admin_sessions" CASCADE;
  DROP TABLE "portfolio_tools" CASCADE;
  DROP TABLE "portfolio" CASCADE;
  DROP TABLE "portfolio_rels" CASCADE;
  DROP TABLE "_portfolio_v_version_tools" CASCADE;
  DROP TABLE "_portfolio_v" CASCADE;
  DROP TABLE "_portfolio_v_rels" CASCADE;
  DROP TABLE "music_tracks" CASCADE;
  DROP TABLE "music" CASCADE;
  DROP TABLE "_music_v_version_tracks" CASCADE;
  DROP TABLE "_music_v" CASCADE;
  DROP TABLE "artwork" CASCADE;
  DROP TABLE "artwork_rels" CASCADE;
  DROP TABLE "_artwork_v" CASCADE;
  DROP TABLE "_artwork_v_rels" CASCADE;
  DROP TABLE "videos" CASCADE;
  DROP TABLE "_videos_v" CASCADE;
  DROP TABLE "documents" CASCADE;
  DROP TABLE "_documents_v" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "_media_v" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "website_settings_contact_social_links" CASCADE;
  DROP TABLE "website_settings_venture_capabilities" CASCADE;
  DROP TABLE "website_settings" CASCADE;
  DROP TABLE "website_settings_rels" CASCADE;
  DROP TABLE "_website_settings_v_version_contact_social_links" CASCADE;
  DROP TABLE "_website_settings_v_version_venture_capabilities" CASCADE;
  DROP TABLE "_website_settings_v" CASCADE;
  DROP TABLE "_website_settings_v_rels" CASCADE;
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_portfolio_category";
  DROP TYPE "public"."enum_portfolio_world";
  DROP TYPE "public"."enum_portfolio_status";
  DROP TYPE "public"."enum__portfolio_v_version_category";
  DROP TYPE "public"."enum__portfolio_v_version_world";
  DROP TYPE "public"."enum__portfolio_v_version_status";
  DROP TYPE "public"."enum_music_release_type";
  DROP TYPE "public"."enum_music_status";
  DROP TYPE "public"."enum__music_v_version_release_type";
  DROP TYPE "public"."enum__music_v_version_status";
  DROP TYPE "public"."enum_artwork_category";
  DROP TYPE "public"."enum_artwork_status";
  DROP TYPE "public"."enum__artwork_v_version_category";
  DROP TYPE "public"."enum__artwork_v_version_status";
  DROP TYPE "public"."enum_videos_category";
  DROP TYPE "public"."enum_videos_status";
  DROP TYPE "public"."enum__videos_v_version_category";
  DROP TYPE "public"."enum__videos_v_version_status";
  DROP TYPE "public"."enum_documents_category";
  DROP TYPE "public"."enum_documents_status";
  DROP TYPE "public"."enum__documents_v_version_category";
  DROP TYPE "public"."enum__documents_v_version_status";
  DROP TYPE "public"."enum_media_media_category";
  DROP TYPE "public"."enum_media_status";
  DROP TYPE "public"."enum__media_v_version_media_category";
  DROP TYPE "public"."enum__media_v_version_status";
  DROP TYPE "public"."enum_website_settings_status";
  DROP TYPE "public"."enum__website_settings_v_version_status";`)
}
