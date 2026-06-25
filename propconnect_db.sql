BEGIN;


CREATE TABLE IF NOT EXISTS admin.alembic_version
(
    version_num character varying(32) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num)
);

CREATE TABLE IF NOT EXISTS admin.amenity
(
    id uuid NOT NULL,
    category_id uuid NOT NULL,
    name character varying COLLATE pg_catalog."default" NOT NULL,
    icon_name character varying COLLATE pg_catalog."default",
    search_tags json,
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT amenity_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS admin.amenity_category
(
    id uuid NOT NULL,
    name character varying COLLATE pg_catalog."default" NOT NULL,
    icon_name character varying COLLATE pg_catalog."default",
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT amenity_category_pkey PRIMARY KEY (id),
    CONSTRAINT amenity_category_name_key UNIQUE (name)
);

CREATE TABLE IF NOT EXISTS admin.auto_publish_config
(
    id uuid NOT NULL,
    is_enabled boolean NOT NULL,
    min_badge_level admin.badge_level_enum NOT NULL,
    max_dispute_rate_percent double precision NOT NULL,
    max_rejection_rate_percent double precision NOT NULL,
    min_approved_listings integer NOT NULL,
    evaluation_window_days integer NOT NULL,
    random_review_percent double precision NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT auto_publish_config_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS admin.badge_config
(
    id uuid NOT NULL,
    badge_level admin.badge_level_enum NOT NULL,
    score double precision NOT NULL,
    amount numeric(10, 2),
    currency admin.currency_enum,
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT badge_config_pkey PRIMARY KEY (id),
    CONSTRAINT badge_config_badge_level_key UNIQUE (badge_level)
);

CREATE TABLE IF NOT EXISTS admin.cities
(
    id uuid NOT NULL,
    name character varying(255) COLLATE pg_catalog."default" NOT NULL,
    state_id uuid NOT NULL,
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT cities_pkey PRIMARY KEY (id),
    CONSTRAINT uq_city_name_state UNIQUE (name, state_id)
);

CREATE TABLE IF NOT EXISTS admin.countries
(
    id uuid NOT NULL,
    name character varying(255) COLLATE pg_catalog."default" NOT NULL,
    code character varying(255) COLLATE pg_catalog."default" NOT NULL,
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT countries_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS admin.data_retention_audit
(
    id uuid NOT NULL,
    run_at timestamp with time zone NOT NULL,
    dry_run boolean NOT NULL,
    eligible_count integer NOT NULL,
    delete_counts jsonb,
    errors jsonb,
    duration_ms integer,
    CONSTRAINT data_retention_audit_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS admin.data_retention_policies
(
    id uuid NOT NULL,
    policy_type admin.data_retention_policy_type_enum NOT NULL,
    retention_days integer NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT data_retention_policies_pkey PRIMARY KEY (id),
    CONSTRAINT data_retention_policies_policy_type_key UNIQUE (policy_type)
);

CREATE TABLE IF NOT EXISTS admin.featured_list_config
(
    id uuid NOT NULL,
    max_items integer,
    validity_days integer NOT NULL,
    amount double precision,
    currency admin.currency_enum,
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT featured_list_config_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS admin.featured_listing_collection
(
    id uuid NOT NULL,
    name character varying(100) COLLATE pg_catalog."default" NOT NULL,
    is_deleted boolean NOT NULL DEFAULT false,
    created_by uuid NOT NULL,
    updated_by uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    start_date timestamp with time zone NOT NULL,
    end_date timestamp with time zone NOT NULL,
    status admin.featured_collection_status_enum NOT NULL,
    CONSTRAINT featured_listing_collection_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS admin.listing_config
(
    id uuid NOT NULL,
    badge_level admin.badge_level_enum NOT NULL,
    validity_days integer NOT NULL,
    renewal_reminder_days json,
    is_active boolean NOT NULL,
    default_listing_slots integer,
    amount double precision,
    currency admin.currency_enum,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT listing_config_pkey PRIMARY KEY (id),
    CONSTRAINT listing_config_badge_level_key UNIQUE (badge_level)
);

CREATE TABLE IF NOT EXISTS admin.search_ranking_config
(
    id uuid NOT NULL,
    name character varying COLLATE pg_catalog."default" NOT NULL,
    weight numeric(5, 2) NOT NULL,
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT search_ranking_config_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS admin.seo_meta_config
(
    id uuid NOT NULL,
    page_link character varying COLLATE pg_catalog."default" NOT NULL,
    meta_title character varying COLLATE pg_catalog."default",
    meta_description text COLLATE pg_catalog."default",
    meta_keywords character varying COLLATE pg_catalog."default",
    og_title character varying COLLATE pg_catalog."default",
    og_description text COLLATE pg_catalog."default",
    created_by uuid NOT NULL,
    updated_by uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT seo_meta_config_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS admin.states
(
    id uuid NOT NULL,
    name character varying(255) COLLATE pg_catalog."default" NOT NULL,
    code character varying(255) COLLATE pg_catalog."default" NOT NULL,
    country_id uuid NOT NULL,
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT states_pkey PRIMARY KEY (id),
    CONSTRAINT uq_state_code_country UNIQUE (country_id, code),
    CONSTRAINT uq_state_name_country UNIQUE (name, country_id)
);

CREATE TABLE IF NOT EXISTS admin.system_policy
(
    id uuid NOT NULL,
    policy_type admin.policy_type_enum NOT NULL,
    role_type admin.role_enum,
    version integer NOT NULL,
    content text COLLATE pg_catalog."default" NOT NULL,
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    published_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT system_policy_pkey PRIMARY KEY (id),
    CONSTRAINT uq_system_policy_type_role_version UNIQUE (policy_type, role_type, version)
);

CREATE TABLE IF NOT EXISTS admin.trust_score_config
(
    id uuid NOT NULL,
    name character varying COLLATE pg_catalog."default" NOT NULL,
    weight numeric(5, 2) NOT NULL,
    is_active boolean NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT trust_score_config_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS admin.trust_tier_config
(
    id uuid NOT NULL,
    tier_name character varying(50) COLLATE pg_catalog."default" NOT NULL,
    min_score integer NOT NULL,
    max_score integer NOT NULL,
    multiplier double precision NOT NULL,
    is_active boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT trust_tier_config_pkey PRIMARY KEY (id),
    CONSTRAINT trust_tier_config_tier_name_key UNIQUE (tier_name)
);

CREATE TABLE IF NOT EXISTS admin.watermark_config
(
    id uuid NOT NULL,
    is_enabled boolean NOT NULL,
    text character varying COLLATE pg_catalog."default" NOT NULL,
    opacity numeric(2, 1) NOT NULL,
    "position" admin.watermark_position_enum NOT NULL,
    created_by uuid,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT watermark_config_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.admin_invites
(
    id uuid NOT NULL,
    invitee_email character varying COLLATE pg_catalog."default" NOT NULL,
    role_id uuid,
    token character varying COLLATE pg_catalog."default" NOT NULL,
    status auth.invite_status_enum NOT NULL,
    expires_at timestamp with time zone,
    admin_id uuid,
    accepted_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT admin_invites_pkey PRIMARY KEY (id),
    CONSTRAINT admin_invites_token_key UNIQUE (token)
);

CREATE TABLE IF NOT EXISTS auth.admin_role_permissions
(
    id uuid NOT NULL,
    role_id uuid NOT NULL,
    permission_id uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT admin_role_permissions_pkey PRIMARY KEY (id),
    CONSTRAINT uq_admin_role_permissions_role_id_permission_id UNIQUE (role_id, permission_id)
);

CREATE TABLE IF NOT EXISTS auth.admin_roles
(
    id uuid NOT NULL,
    name character varying(100) COLLATE pg_catalog."default" NOT NULL,
    description text COLLATE pg_catalog."default",
    is_system_role boolean NOT NULL,
    is_active boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT admin_roles_pkey PRIMARY KEY (id),
    CONSTRAINT uq_admin_roles_name UNIQUE (name)
);

CREATE TABLE IF NOT EXISTS auth.admins
(
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    country_id uuid,
    state_id uuid,
    city_id uuid,
    profile_status auth.profile_status_enum NOT NULL DEFAULT 'ACTIVE'::auth.profile_status_enum,
    suspended_at timestamp with time zone,
    suspended_by uuid,
    suspension_reason character varying COLLATE pg_catalog."default",
    deactivated_at timestamp with time zone,
    deactivation_reason character varying COLLATE pg_catalog."default",
    role_id uuid,
    CONSTRAINT admins_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.agencies
(
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    preferred_start_time time without time zone,
    preferred_end_time time without time zone,
    available_slots integer,
    additional_slots integer,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    downgrade_update_required boolean NOT NULL DEFAULT false,
    downgrade_deadline timestamp with time zone,
    country_id uuid,
    state_id uuid,
    city_id uuid,
    brand_name character varying COLLATE pg_catalog."default",
    logo_key character varying COLLATE pg_catalog."default",
    description text COLLATE pg_catalog."default",
    profile_status auth.profile_status_enum NOT NULL DEFAULT 'ACTIVE'::auth.profile_status_enum,
    suspended_at timestamp with time zone,
    suspended_by uuid,
    suspension_reason character varying COLLATE pg_catalog."default",
    deactivated_at timestamp with time zone,
    deactivation_reason character varying COLLATE pg_catalog."default",
    CONSTRAINT agencies_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.agency_invites
(
    id uuid NOT NULL,
    agency_id uuid NOT NULL,
    invitee_email character varying COLLATE pg_catalog."default" NOT NULL,
    token character varying COLLATE pg_catalog."default" NOT NULL,
    status auth.invite_status_enum NOT NULL,
    expires_at timestamp with time zone,
    sub_agent_id uuid,
    accepted_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT agency_invites_pkey PRIMARY KEY (id),
    CONSTRAINT agency_invites_token_key UNIQUE (token)
);

CREATE TABLE IF NOT EXISTS auth.agents
(
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    preferred_start_time time without time zone,
    preferred_end_time time without time zone,
    available_slots integer,
    additional_slots integer,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    downgrade_update_required boolean NOT NULL DEFAULT false,
    downgrade_deadline timestamp with time zone,
    country_id uuid,
    state_id uuid,
    city_id uuid,
    profile_status auth.profile_status_enum NOT NULL DEFAULT 'ACTIVE'::auth.profile_status_enum,
    suspended_at timestamp with time zone,
    suspended_by uuid,
    suspension_reason character varying COLLATE pg_catalog."default",
    deactivated_at timestamp with time zone,
    deactivation_reason character varying COLLATE pg_catalog."default",
    CONSTRAINT agents_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.alembic_version
(
    version_num character varying(32) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num)
);

CREATE TABLE IF NOT EXISTS auth.audit_trail
(
    id uuid NOT NULL,
    actor_user_id uuid,
    actor_profile_id uuid,
    module auth.audit_module_enum NOT NULL,
    action_type auth.audit_action_enum NOT NULL,
    target_entity_id uuid NOT NULL,
    target_entity_type character varying(100) COLLATE pg_catalog."default" NOT NULL,
    target_owner_id uuid,
    ip_address character varying(64) COLLATE pg_catalog."default",
    before_values jsonb,
    after_values jsonb,
    metadata jsonb,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    CONSTRAINT audit_trail_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.badge_downgrade
(
    id uuid NOT NULL,
    profile_id uuid NOT NULL,
    entity_type auth.badge_downgrade_entity_type_enum NOT NULL,
    previous_badge auth.badge_level_enum NOT NULL,
    new_badge auth.badge_level_enum NOT NULL,
    reason_type auth.badge_downgrade_reason_type_enum NOT NULL,
    reason_metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
    status auth.badge_downgrade_status_enum NOT NULL,
    is_active boolean NOT NULL DEFAULT true,
    restored_at timestamp with time zone,
    restored_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    CONSTRAINT badge_downgrade_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.buyers
(
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    country_id uuid,
    state_id uuid,
    city_id uuid,
    profile_status auth.profile_status_enum NOT NULL DEFAULT 'ACTIVE'::auth.profile_status_enum,
    suspended_at timestamp with time zone,
    suspended_by uuid,
    suspension_reason character varying COLLATE pg_catalog."default",
    deactivated_at timestamp with time zone,
    deactivation_reason character varying COLLATE pg_catalog."default",
    CONSTRAINT buyers_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.deleted_identities
(
    user_id uuid NOT NULL,
    anonymized_at timestamp with time zone NOT NULL,
    reason character varying COLLATE pg_catalog."default",
    CONSTRAINT deleted_identities_pkey PRIMARY KEY (user_id)
);

CREATE TABLE IF NOT EXISTS auth.deletion_requests
(
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    profile_id uuid NOT NULL,
    role auth.deletion_request_role_enum NOT NULL,
    status auth.deletion_request_status_enum NOT NULL,
    reason text COLLATE pg_catalog."default" NOT NULL,
    reject_reason_code auth.deletion_reject_reason_enum,
    reject_reason_detail text COLLATE pg_catalog."default",
    reviewed_by uuid,
    reviewed_at timestamp with time zone,
    scheduled_deletion_date timestamp with time zone,
    cancelled_at timestamp with time zone,
    purged_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT deletion_requests_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.notification_digest_preferences
(
    id uuid NOT NULL,
    profile_id uuid NOT NULL,
    daily_digest boolean NOT NULL,
    weekly_digest boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT notification_digest_preferences_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.notification_preferences
(
    id uuid NOT NULL,
    profile_id uuid NOT NULL,
    module character varying COLLATE pg_catalog."default" NOT NULL,
    in_app boolean NOT NULL,
    email boolean NOT NULL,
    sms boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT notification_preferences_pkey PRIMARY KEY (id),
    CONSTRAINT uq_notification_preferences_profile_module UNIQUE (profile_id, module)
);

CREATE TABLE IF NOT EXISTS auth.permissions
(
    id uuid NOT NULL,
    module character varying(100) COLLATE pg_catalog."default" NOT NULL,
    action character varying(100) COLLATE pg_catalog."default" NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT permissions_pkey PRIMARY KEY (id),
    CONSTRAINT uq_permissions_module_action UNIQUE (module, action)
);

CREATE TABLE IF NOT EXISTS auth.pii_access_log
(
    id uuid NOT NULL,
    actor_user_id uuid NOT NULL,
    actor_profile_id uuid NOT NULL,
    target_user_id uuid,
    target_profile_id uuid,
    module auth.pii_module_enum NOT NULL,
    access_type auth.pii_access_type_enum NOT NULL,
    reason_code auth.pii_reason_code_enum NOT NULL,
    endpoint character varying(256) COLLATE pg_catalog."default" NOT NULL,
    accessed_fields jsonb NOT NULL,
    metadata jsonb,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    CONSTRAINT pii_access_log_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.profile_trust_score_current
(
    profile_id uuid NOT NULL,
    role character varying(20) COLLATE pg_catalog."default" NOT NULL,
    listing_quality_score numeric(5, 2),
    kyc_score numeric(5, 2),
    behavior_score numeric(5, 2),
    tenure_score numeric(5, 2),
    dispute_score numeric(5, 2),
    engagement_score numeric(5, 2),
    trust_score numeric(5, 2) NOT NULL,
    last_snapshot_date date NOT NULL,
    last_calculated_at timestamp with time zone NOT NULL,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now(),
    graph_trust_score numeric(5, 2),
    CONSTRAINT profile_trust_score_current_pkey PRIMARY KEY (profile_id)
);

CREATE TABLE IF NOT EXISTS auth.profile_trust_score_history
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    profile_id uuid NOT NULL,
    role character varying(20) COLLATE pg_catalog."default" NOT NULL,
    snapshot_date date NOT NULL,
    listing_quality_score numeric(5, 2),
    kyc_score numeric(5, 2),
    behavior_score numeric(5, 2),
    tenure_score numeric(5, 2),
    dispute_score numeric(5, 2),
    engagement_score numeric(5, 2),
    trust_score numeric(5, 2) NOT NULL,
    component_inputs jsonb NOT NULL,
    component_weights jsonb NOT NULL,
    component_errors jsonb,
    calculated_at timestamp with time zone NOT NULL DEFAULT now(),
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now(),
    deleted_at timestamp with time zone,
    graph_trust_score numeric(5, 2),
    CONSTRAINT profile_trust_score_history_pkey PRIMARY KEY (id),
    CONSTRAINT uq_trust_score_history_profile_snapshot UNIQUE (profile_id, snapshot_date)
);

CREATE TABLE IF NOT EXISTS auth.sellers
(
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    preferred_start_time time without time zone,
    preferred_end_time time without time zone,
    available_slots integer,
    additional_slots integer,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    downgrade_update_required boolean NOT NULL DEFAULT false,
    downgrade_deadline timestamp with time zone,
    country_id uuid,
    state_id uuid,
    city_id uuid,
    profile_status auth.profile_status_enum NOT NULL DEFAULT 'ACTIVE'::auth.profile_status_enum,
    suspended_at timestamp with time zone,
    suspended_by uuid,
    suspension_reason character varying COLLATE pg_catalog."default",
    deactivated_at timestamp with time zone,
    deactivation_reason character varying COLLATE pg_catalog."default",
    CONSTRAINT sellers_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.sub_agents
(
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    agency_id uuid,
    country_id uuid,
    state_id uuid,
    city_id uuid,
    preferred_start_time time without time zone,
    preferred_end_time time without time zone,
    profile_status auth.profile_status_enum NOT NULL DEFAULT 'ACTIVE'::auth.profile_status_enum,
    suspended_at timestamp with time zone,
    suspended_by uuid,
    suspension_reason character varying COLLATE pg_catalog."default",
    deactivated_at timestamp with time zone,
    deactivation_reason character varying COLLATE pg_catalog."default",
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT sub_agents_pkey PRIMARY KEY (id),
    CONSTRAINT sub_agents_user_id_key UNIQUE (user_id)
);

CREATE TABLE IF NOT EXISTS auth.user_activity
(
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    profile_id uuid NOT NULL,
    role character varying(20) COLLATE pg_catalog."default" NOT NULL,
    active_date date NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT user_activity_pkey PRIMARY KEY (id),
    CONSTRAINT uq_user_activity_profile_date UNIQUE (profile_id, active_date)
);

CREATE TABLE IF NOT EXISTS auth.user_activity_rollup
(
    id uuid NOT NULL,
    role character varying(20) COLLATE pg_catalog."default" NOT NULL,
    snapshot_date date NOT NULL,
    dau_count integer NOT NULL,
    mau_count integer NOT NULL,
    computed_at timestamp with time zone NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT user_activity_rollup_pkey PRIMARY KEY (id),
    CONSTRAINT uq_activity_rollup_role_date UNIQUE (role, snapshot_date)
);

CREATE TABLE IF NOT EXISTS auth.user_badge
(
    id uuid NOT NULL,
    profile_id uuid NOT NULL,
    badge_level auth.badge_level_enum NOT NULL,
    approved_by uuid NOT NULL,
    approved_at timestamp with time zone NOT NULL,
    expires_at timestamp with time zone,
    status auth.badge_status_enum NOT NULL,
    revoked_at timestamp with time zone,
    revoked_reason character varying COLLATE pg_catalog."default",
    revoked_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    expiry_reminder_sent jsonb,
    CONSTRAINT user_badge_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS auth.user_policy_acceptances
(
    id uuid NOT NULL,
    profile_id uuid NOT NULL,
    policy_id uuid NOT NULL,
    is_accepted boolean NOT NULL,
    accepted_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT user_policy_acceptances_pkey PRIMARY KEY (id),
    CONSTRAINT uq_profile_policy_acceptance UNIQUE (profile_id, policy_id)
);

CREATE TABLE IF NOT EXISTS auth.users
(
    id uuid NOT NULL,
    cognito_user_id uuid NOT NULL,
    email character varying COLLATE pg_catalog."default",
    phone_number character varying COLLATE pg_catalog."default",
    name character varying COLLATE pg_catalog."default",
    profile_photo_url character varying COLLATE pg_catalog."default",
    whatsapp_enabled boolean NOT NULL,
    is_active boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    profile_photo_thumbnail_url character varying COLLATE pg_catalog."default",
    anonymized_at timestamp with time zone,
    CONSTRAINT users_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS buyer.alembic_version
(
    version_num character varying(32) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num)
);

CREATE TABLE IF NOT EXISTS buyer.buyer_favorites
(
    id uuid NOT NULL,
    buyer_profile_id uuid NOT NULL,
    listing_id uuid NOT NULL,
    notes text COLLATE pg_catalog."default",
    tags jsonb NOT NULL DEFAULT '[]'::jsonb,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT buyer_favorites_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS buyer.buyer_preferences
(
    id uuid NOT NULL,
    buyer_profile_id uuid NOT NULL,
    preferred_property_types jsonb,
    preferred_city_ids jsonb,
    min_price double precision,
    max_price double precision,
    min_bedrooms integer,
    min_bathrooms integer,
    preferred_amenity_ids jsonb,
    preferred_location jsonb,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT buyer_preferences_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS buyer.buyer_recently_viewed
(
    id uuid NOT NULL,
    buyer_profile_id uuid NOT NULL,
    listing_id uuid NOT NULL,
    viewed_at timestamp with time zone NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT buyer_recently_viewed_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS buyer.buyer_saved_searches
(
    id uuid NOT NULL,
    buyer_profile_id uuid NOT NULL,
    name character varying(200) COLLATE pg_catalog."default" NOT NULL,
    filters jsonb NOT NULL DEFAULT '{}'::jsonb,
    sort_by character varying(50) COLLATE pg_catalog."default",
    alerts_enabled boolean NOT NULL DEFAULT true,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT buyer_saved_searches_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS graph.alembic_version
(
    version_num character varying(32) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num)
);

CREATE TABLE IF NOT EXISTS graph.anomaly_alert
(
    id uuid NOT NULL,
    pattern_type character varying(50) COLLATE pg_catalog."default" NOT NULL,
    severity character varying(10) COLLATE pg_catalog."default" NOT NULL,
    cluster_node_ids jsonb NOT NULL,
    cluster_edge_ids jsonb NOT NULL,
    detection_metadata jsonb NOT NULL,
    status character varying(20) COLLATE pg_catalog."default" NOT NULL,
    confirmed_by uuid,
    confirmed_at timestamp with time zone,
    dismissed_by uuid,
    dismissed_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT anomaly_alert_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS graph.edge_weight_config
(
    id uuid NOT NULL,
    edge_type character varying(50) COLLATE pg_catalog."default" NOT NULL,
    edge_group character varying(20) COLLATE pg_catalog."default" NOT NULL,
    weight numeric(6, 2) NOT NULL,
    is_active boolean NOT NULL,
    updated_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    CONSTRAINT edge_weight_config_pkey PRIMARY KEY (id),
    CONSTRAINT uq_edge_weight_config_edge_type UNIQUE (edge_type)
);

CREATE TABLE IF NOT EXISTS graph.ingestion_dlq
(
    id uuid NOT NULL,
    event_id uuid,
    event_type character varying(80) COLLATE pg_catalog."default",
    raw_payload jsonb NOT NULL,
    error_class character varying(120) COLLATE pg_catalog."default",
    error_message text COLLATE pg_catalog."default",
    retry_count integer NOT NULL,
    created_at timestamp with time zone NOT NULL,
    CONSTRAINT ingestion_dlq_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS graph.manual_override
(
    id uuid NOT NULL,
    override_type character varying(20) COLLATE pg_catalog."default" NOT NULL,
    target_kind character varying(20) COLLATE pg_catalog."default" NOT NULL,
    target_ref jsonb NOT NULL,
    payload jsonb NOT NULL,
    reason text COLLATE pg_catalog."default" NOT NULL,
    created_by uuid NOT NULL,
    starts_at timestamp with time zone NOT NULL,
    expires_at timestamp with time zone,
    revoked_at timestamp with time zone,
    revoked_by uuid,
    revoke_reason text COLLATE pg_catalog."default",
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT manual_override_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS integration.alembic_version
(
    version_num character varying(32) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num)
);

CREATE TABLE IF NOT EXISTS integration.notification
(
    id uuid NOT NULL,
    user_profile_id uuid NOT NULL,
    notification_type integration.notification_type_enum NOT NULL,
    title character varying COLLATE pg_catalog."default" NOT NULL,
    severity integration.alert_enum NOT NULL,
    message text COLLATE pg_catalog."default" NOT NULL,
    is_read boolean NOT NULL,
    read_at timestamp with time zone,
    notification_metadata json,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    module character varying(50) COLLATE pg_catalog."default",
    CONSTRAINT notification_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS integration.refund_requests
(
    id uuid NOT NULL,
    transaction_id uuid NOT NULL,
    requested_by_profile_id uuid NOT NULL,
    requested_by_role integration.requested_by_role_enum NOT NULL,
    reason_code integration.user_refund_reason_enum NOT NULL,
    reason_note text COLLATE pg_catalog."default" NOT NULL,
    status integration.refund_request_status_enum NOT NULL,
    decided_by_admin_id uuid,
    decision_reason_code integration.admin_refund_decision_reason_enum,
    decision_note text COLLATE pg_catalog."default",
    decided_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    CONSTRAINT refund_requests_pkey PRIMARY KEY (id),
    CONSTRAINT refund_requests_transaction_id_key UNIQUE (transaction_id)
);

CREATE TABLE IF NOT EXISTS integration.transactions
(
    id uuid NOT NULL,
    reference character varying(128) COLLATE pg_catalog."default" NOT NULL,
    profile_id uuid NOT NULL,
    role character varying(32) COLLATE pg_catalog."default" NOT NULL,
    payment_type integration.payment_type_enum NOT NULL,
    amount bigint NOT NULL,
    currency integration.currency_enum NOT NULL,
    status integration.payment_transaction_status_enum NOT NULL,
    paystack_access_code character varying(128) COLLATE pg_catalog."default",
    authorization_url character varying(512) COLLATE pg_catalog."default",
    paystack_transaction_id character varying(128) COLLATE pg_catalog."default",
    metadata_json jsonb NOT NULL,
    webhook_response_json jsonb,
    webhook_event_name character varying(128) COLLATE pg_catalog."default",
    webhook_event_id character varying(256) COLLATE pg_catalog."default",
    webhook_received_at timestamp with time zone,
    webhook_processed_at timestamp with time zone,
    initiated_at timestamp with time zone NOT NULL,
    paid_at timestamp with time zone,
    refunded_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    slots_applied boolean NOT NULL,
    slot_finalization_state integration.slot_finalization_state_enum NOT NULL,
    slots_applied_at timestamp with time zone,
    slot_finalization_error text COLLATE pg_catalog."default",
    badge_applied boolean NOT NULL,
    badge_finalization_state integration.badge_finalization_state_enum NOT NULL,
    badge_applied_at timestamp with time zone,
    badge_finalization_error text COLLATE pg_catalog."default",
    receipt_file_path character varying(512) COLLATE pg_catalog."default",
    featured_applied boolean NOT NULL,
    featured_finalization_state integration.featured_finalization_state_enum NOT NULL,
    featured_applied_at timestamp with time zone,
    featured_finalization_error text COLLATE pg_catalog."default",
    CONSTRAINT transactions_pkey PRIMARY KEY (id),
    CONSTRAINT transactions_reference_key UNIQUE (reference)
);

CREATE TABLE IF NOT EXISTS kyc.alembic_version
(
    version_num character varying(32) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num)
);

CREATE TABLE IF NOT EXISTS kyc.kyc_data
(
    id uuid NOT NULL,
    profile_id uuid NOT NULL,
    kyc_template_id uuid NOT NULL,
    template_version integer NOT NULL,
    status kyc.kyc_status_enum NOT NULL,
    resubmission_count integer NOT NULL,
    kyc_data jsonb NOT NULL,
    approved_at timestamp with time zone,
    rejected_at timestamp with time zone,
    is_approved_initially boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    version_upgrade_required boolean NOT NULL DEFAULT false,
    submitted_at timestamp with time zone,
    submitted_role kyc.kyc_submitted_role_enum,
    kyc_score integer NOT NULL DEFAULT 0,
    grace_period_ends_at timestamp with time zone,
    CONSTRAINT kyc_data_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS kyc.kyc_scores
(
    id uuid NOT NULL,
    kyc_data_id uuid NOT NULL,
    profile_id uuid NOT NULL,
    scored_template_id uuid NOT NULL,
    scored_template_version integer NOT NULL,
    mandatory_score integer NOT NULL DEFAULT 0,
    optional_score integer NOT NULL DEFAULT 0,
    total_score integer NOT NULL DEFAULT 0,
    mandatory_total integer NOT NULL DEFAULT 0,
    mandatory_verified integer NOT NULL DEFAULT 0,
    optional_total integer NOT NULL DEFAULT 0,
    optional_verified integer NOT NULL DEFAULT 0,
    optional_applicable boolean NOT NULL DEFAULT false,
    is_in_grace_period boolean NOT NULL DEFAULT false,
    grace_period_ends_at timestamp with time zone,
    last_calculated_at timestamp with time zone NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT kyc_scores_pkey PRIMARY KEY (id),
    CONSTRAINT uq_kyc_scores_kyc_data_id UNIQUE (kyc_data_id)
);

CREATE TABLE IF NOT EXISTS kyc.kyc_templates
(
    id uuid NOT NULL,
    role_type kyc.role_type_enum NOT NULL,
    country_id uuid NOT NULL,
    state_id uuid,
    version integer NOT NULL,
    grace_period_days integer,
    metadata_fields jsonb NOT NULL,
    created_by uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT kyc_templates_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS listing.admin_moderation_kpi
(
    admin_id uuid NOT NULL,
    total_moderation_time_seconds double precision NOT NULL,
    total_reviews integer NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT admin_moderation_kpi_pkey PRIMARY KEY (admin_id)
);

CREATE TABLE IF NOT EXISTS listing.alembic_version
(
    version_num character varying(32) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num)
);

CREATE TABLE IF NOT EXISTS listing.analytics_review_event
(
    id uuid NOT NULL,
    event_key character varying(128) COLLATE pg_catalog."default" NOT NULL,
    source_entity_type character varying(32) COLLATE pg_catalog."default" NOT NULL,
    source_entity_id uuid NOT NULL,
    admin_id uuid,
    admin_role_at_action character varying(64) COLLATE pg_catalog."default" NOT NULL,
    metric_key character varying(64) COLLATE pg_catalog."default" NOT NULL,
    group_by character varying(32) COLLATE pg_catalog."default" NOT NULL,
    group_value character varying(128) COLLATE pg_catalog."default" NOT NULL,
    submitted_at timestamp with time zone NOT NULL,
    decided_at timestamp with time zone NOT NULL,
    duration_seconds double precision NOT NULL,
    decision character varying(32) COLLATE pg_catalog."default",
    category character varying(64) COLLATE pg_catalog."default",
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT analytics_review_event_pkey PRIMARY KEY (id),
    CONSTRAINT analytics_review_event_event_key_key UNIQUE (event_key)
);

CREATE TABLE IF NOT EXISTS listing.analytics_rollup_daily
(
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    bucket_date date NOT NULL,
    metric_key character varying(64) COLLATE pg_catalog."default" NOT NULL,
    group_by character varying(32) COLLATE pg_catalog."default" NOT NULL,
    group_value character varying(128) COLLATE pg_catalog."default" NOT NULL,
    total_seconds double precision NOT NULL,
    total_count integer NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT pk_analytics_rollup_daily PRIMARY KEY (id),
    CONSTRAINT uq_analytics_rollup_daily_grain UNIQUE (bucket_date, metric_key, group_by, group_value)
);

CREATE TABLE IF NOT EXISTS listing.appointment_no_show_requests
(
    id uuid NOT NULL,
    appointment_id uuid NOT NULL,
    requested_by_profile_id uuid NOT NULL,
    requested_against_profile_id uuid NOT NULL,
    reason character varying COLLATE pg_catalog."default" NOT NULL,
    status listing.no_show_request_status_enum NOT NULL,
    response_reason character varying COLLATE pg_catalog."default",
    responded_by_profile_id uuid,
    responded_at timestamp with time zone,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    dispute_ticket_id uuid,
    CONSTRAINT appointment_no_show_requests_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS listing.availability_slots
(
    id uuid NOT NULL,
    profile_id uuid NOT NULL,
    slot_type listing.availability_slot_type_enum NOT NULL,
    recurrence_type listing.availability_recurrence_type_enum NOT NULL,
    day_of_week integer,
    date date,
    start_time time without time zone,
    end_time time without time zone,
    all_day boolean NOT NULL,
    timezone character varying(100) COLLATE pg_catalog."default" NOT NULL,
    is_active boolean NOT NULL,
    slot_fingerprint character varying(64) COLLATE pg_catalog."default" NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    outlook_calendar_event_id character varying(255) COLLATE pg_catalog."default",
    google_calendar_event_id character varying(255) COLLATE pg_catalog."default",
    CONSTRAINT availability_slots_pkey PRIMARY KEY (id),
    CONSTRAINT uq_availability_profile_fingerprint UNIQUE (profile_id, slot_fingerprint)
);

CREATE TABLE IF NOT EXISTS listing.duplicate_detections
(
    id uuid NOT NULL,
    primary_listing_id uuid NOT NULL,
    duplicate_listing_id uuid NOT NULL,
    similarity_score double precision NOT NULL,
    detection_reason listing.duplicate_detection_reason_enum NOT NULL,
    status listing.duplicate_status_enum NOT NULL,
    reviewed_at timestamp with time zone,
    reviewed_by uuid,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT duplicate_detections_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS listing.listing_amenities
(
    id uuid NOT NULL,
    listing_id uuid NOT NULL,
    amenity_id uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    CONSTRAINT listing_amenities_pkey PRIMARY KEY (id),
    CONSTRAINT uq_listing_amenity UNIQUE (listing_id, amenity_id)
);

CREATE TABLE IF NOT EXISTS listing.listing_engagement_scores
(
    id uuid NOT NULL,
    listing_id uuid NOT NULL,
    city_id uuid NOT NULL,
    views_count integer NOT NULL DEFAULT 0,
    saves_count integer NOT NULL DEFAULT 0,
    inquiries_count integer NOT NULL DEFAULT 0,
    viewings_count integer NOT NULL DEFAULT 0,
    raw_engagement numeric(10, 4) NOT NULL,
    percentile_in_city numeric(5, 2) NOT NULL,
    engagement_score numeric(5, 2) NOT NULL,
    last_calculated_at timestamp with time zone NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT listing_engagement_scores_pkey PRIMARY KEY (id),
    CONSTRAINT uq_listing_engagement_scores_listing_id UNIQUE (listing_id)
);

CREATE TABLE IF NOT EXISTS listing.listing_media
(
    id uuid NOT NULL,
    listing_id uuid NOT NULL,
    media_type listing.listing_media_type_enum NOT NULL,
    file_url character varying COLLATE pg_catalog."default",
    external_url character varying COLLATE pg_catalog."default",
    resolution_pass boolean NOT NULL,
    file_size_mb double precision,
    is_watermarked boolean NOT NULL,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    thumbnail_url character varying COLLATE pg_catalog."default",
    CONSTRAINT listing_media_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS listing.listing_quality_scores
(
    id uuid NOT NULL,
    listing_id uuid NOT NULL,
    photo_count_score integer NOT NULL DEFAULT 0,
    video_score integer NOT NULL DEFAULT 0,
    brochure_score integer NOT NULL DEFAULT 0,
    floor_plan_score integer NOT NULL DEFAULT 0,
    resolution_watermark_score integer NOT NULL DEFAULT 0,
    media_score integer NOT NULL DEFAULT 0,
    core_fields_score integer NOT NULL DEFAULT 0,
    amenities_score integer NOT NULL DEFAULT 0,
    description_score integer NOT NULL DEFAULT 0,
    data_completeness_score integer NOT NULL DEFAULT 0,
    total_score double precision NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT listing_quality_scores_pkey PRIMARY KEY (id),
    CONSTRAINT uq_listing_quality_score_listing_id UNIQUE (listing_id)
);

CREATE TABLE IF NOT EXISTS listing.listing_views
(
    id uuid NOT NULL,
    listing_id uuid NOT NULL,
    buyer_id uuid NOT NULL,
    view_date date NOT NULL,
    viewed_at timestamp with time zone NOT NULL,
    created_at timestamp with time zone NOT NULL,
    CONSTRAINT listing_views_pkey PRIMARY KEY (id),
    CONSTRAINT uq_listing_views_listing_buyer_view_date UNIQUE (listing_id, buyer_id, view_date)
);

CREATE TABLE IF NOT EXISTS listing.listings
(
    id uuid NOT NULL,
    title character varying COLLATE pg_catalog."default" NOT NULL,
    description text COLLATE pg_catalog."default" NOT NULL,
    property_type listing.listing_property_type_enum NOT NULL,
    status listing.listing_status_enum NOT NULL,
    price double precision NOT NULL,
    currency listing.currency_enum NOT NULL,
    property_size double precision NOT NULL,
    property_size_unit listing.property_size_unit_enum NOT NULL,
    bedrooms integer,
    bathrooms integer,
    year_built integer,
    city_id uuid,
    address character varying(1000) COLLATE pg_catalog."default",
    latitude double precision,
    longitude double precision,
    moderation_reason character varying COLLATE pg_catalog."default",
    moderation_reviewed_at timestamp with time zone,
    approved_by uuid,
    is_auto_published boolean NOT NULL,
    quality_score integer,
    published_at timestamp with time zone,
    expires_at timestamp with time zone,
    is_duplicate_flagged boolean NOT NULL,
    rejection_count integer NOT NULL,
    profile_id uuid NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    submitted_at timestamp with time zone,
    admin_review_flag boolean NOT NULL DEFAULT false,
    sampled boolean NOT NULL DEFAULT false,
    sampled_at timestamp with time zone,
    expiry_reminder_sent jsonb NOT NULL DEFAULT '[]'::jsonb,
    property_sub_type character varying COLLATE pg_catalog."default",
    property_status listing.property_status_enum,
    is_selected_for_retention boolean NOT NULL DEFAULT false,
    is_flagged boolean NOT NULL DEFAULT false,
    flagged_at timestamp with time zone,
    flagged_by uuid,
    flag_reason character varying COLLATE pg_catalog."default",
    deleted_by uuid,
    admin_comment character varying COLLATE pg_catalog."default",
    assigned_id uuid,
    on_behalf_of boolean NOT NULL DEFAULT false,
    view_count integer NOT NULL DEFAULT 0,
    area character varying(1000) COLLATE pg_catalog."default",
    is_featured boolean NOT NULL DEFAULT false,
    featured_collection_id uuid,
    featured_valid_until timestamp with time zone,
    is_considered_downgrade boolean NOT NULL DEFAULT false,
    CONSTRAINT listings_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS listing.user_calendar_integrations
(
    id uuid NOT NULL,
    user_id uuid NOT NULL,
    provider character varying(32) COLLATE pg_catalog."default" NOT NULL,
    access_token character varying COLLATE pg_catalog."default" NOT NULL,
    refresh_token character varying COLLATE pg_catalog."default" NOT NULL,
    expiry timestamp with time zone NOT NULL,
    is_connected boolean NOT NULL DEFAULT true,
    sync_enabled boolean NOT NULL DEFAULT false,
    created_at timestamp with time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp with time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at timestamp with time zone,
    account_email character varying(320) COLLATE pg_catalog."default",
    last_synced_at timestamp with time zone,
    CONSTRAINT user_calendar_integrations_pkey PRIMARY KEY (id),
    CONSTRAINT uq_user_calendar_integrations_user_provider UNIQUE (user_id, provider)
);

CREATE TABLE IF NOT EXISTS listing.viewing_appointments
(
    id uuid NOT NULL,
    listing_id uuid NOT NULL,
    buyer_id uuid NOT NULL,
    start_time timestamp with time zone NOT NULL,
    end_time timestamp with time zone NOT NULL,
    status listing.appointment_status_enum NOT NULL,
    seller_notes character varying COLLATE pg_catalog."default",
    cancellation_reason character varying COLLATE pg_catalog."default",
    google_calendar_event_id character varying COLLATE pg_catalog."default",
    outlook_calendar_event_id character varying COLLATE pg_catalog."default",
    sync_status boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    is_reschedule boolean NOT NULL,
    reminder_24h_sent_at timestamp with time zone,
    reminder_2h_sent_at timestamp with time zone,
    CONSTRAINT viewing_appointments_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS review.alembic_version
(
    version_num character varying(32) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT alembic_version_pkc PRIMARY KEY (version_num)
);

CREATE TABLE IF NOT EXISTS review.ticket_attachments
(
    id uuid NOT NULL,
    ticket_id uuid NOT NULL,
    uploaded_by_profile_id uuid NOT NULL,
    uploaded_by_role character varying(20) COLLATE pg_catalog."default" NOT NULL,
    file_name character varying COLLATE pg_catalog."default" NOT NULL,
    file_type character varying(100) COLLATE pg_catalog."default" NOT NULL,
    file_key character varying COLLATE pg_catalog."default" NOT NULL,
    file_size_kb integer NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    CONSTRAINT ticket_attachments_pkey PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS review.tickets
(
    id uuid NOT NULL,
    ticket_number character varying COLLATE pg_catalog."default" NOT NULL,
    ticket_type review.ticket_type_enum NOT NULL,
    reporter_profile_id uuid NOT NULL,
    reporter_role character varying(20) COLLATE pg_catalog."default" NOT NULL,
    reported_profile_id uuid,
    reported_role character varying(20) COLLATE pg_catalog."default",
    category review.ticket_category_enum NOT NULL,
    subject character varying(255) COLLATE pg_catalog."default" NOT NULL,
    description text COLLATE pg_catalog."default" NOT NULL,
    severity review.ticket_severity_enum NOT NULL,
    status review.ticket_status_enum NOT NULL,
    assigned_admin_id uuid,
    assigned_at timestamp with time zone,
    evidence_request_message text COLLATE pg_catalog."default",
    evidence_requested_at timestamp with time zone,
    last_reporter_activity_at timestamp with time zone,
    outcome review.dispute_outcome_enum,
    evidence_strength review.evidence_strength_enum,
    resolution_type review.resolution_type_enum,
    admin_notes text COLLATE pg_catalog."default",
    public_resolution_note text COLLATE pg_catalog."default",
    resolved_by_admin_id uuid,
    resolved_at timestamp with time zone,
    ticket_metadata jsonb,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL,
    deleted_at timestamp with time zone,
    is_considered_downgrade boolean NOT NULL DEFAULT false,
    confidence_level review.confidence_level_enum,
    dispute_penalty_base numeric(8, 4),
    CONSTRAINT tickets_pkey PRIMARY KEY (id)
);

ALTER TABLE IF EXISTS admin.amenity
    ADD CONSTRAINT amenity_category_id_fkey FOREIGN KEY (category_id)
    REFERENCES admin.amenity_category (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION;
CREATE INDEX IF NOT EXISTS ix_admin_amenity_category_id
    ON admin.amenity(category_id);


ALTER TABLE IF EXISTS admin.cities
    ADD CONSTRAINT cities_state_id_fkey FOREIGN KEY (state_id)
    REFERENCES admin.states (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION;
CREATE INDEX IF NOT EXISTS ix_admin_cities_state_id
    ON admin.cities(state_id);


ALTER TABLE IF EXISTS admin.states
    ADD CONSTRAINT states_country_id_fkey FOREIGN KEY (country_id)
    REFERENCES admin.countries (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION;
CREATE INDEX IF NOT EXISTS ix_admin_states_country_id
    ON admin.states(country_id);


ALTER TABLE IF EXISTS auth.admin_invites
    ADD CONSTRAINT admin_invites_role_id_fkey FOREIGN KEY (role_id)
    REFERENCES auth.admin_roles (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS ix_admin_invites_role_id
    ON auth.admin_invites(role_id);


ALTER TABLE IF EXISTS auth.admin_role_permissions
    ADD CONSTRAINT admin_role_permissions_permission_id_fkey FOREIGN KEY (permission_id)
    REFERENCES auth.permissions (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_auth_admin_role_permissions_permission_id
    ON auth.admin_role_permissions(permission_id);


ALTER TABLE IF EXISTS auth.admin_role_permissions
    ADD CONSTRAINT admin_role_permissions_role_id_fkey FOREIGN KEY (role_id)
    REFERENCES auth.admin_roles (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_auth_admin_role_permissions_role_id
    ON auth.admin_role_permissions(role_id);


ALTER TABLE IF EXISTS auth.admins
    ADD CONSTRAINT admins_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES auth.users (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_auth_admins_user_id
    ON auth.admins(user_id);


ALTER TABLE IF EXISTS auth.admins
    ADD CONSTRAINT fk_admins_role_id_admin_roles FOREIGN KEY (role_id)
    REFERENCES auth.admin_roles (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS ix_auth_admins_role_id
    ON auth.admins(role_id);


ALTER TABLE IF EXISTS auth.agencies
    ADD CONSTRAINT agencies_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES auth.users (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_auth_agencies_user_id
    ON auth.agencies(user_id);


ALTER TABLE IF EXISTS auth.agency_invites
    ADD CONSTRAINT agency_invites_agency_id_fkey FOREIGN KEY (agency_id)
    REFERENCES auth.agencies (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;


ALTER TABLE IF EXISTS auth.agents
    ADD CONSTRAINT agents_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES auth.users (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_auth_agents_user_id
    ON auth.agents(user_id);


ALTER TABLE IF EXISTS auth.buyers
    ADD CONSTRAINT buyers_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES auth.users (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_auth_buyers_user_id
    ON auth.buyers(user_id);


ALTER TABLE IF EXISTS auth.deletion_requests
    ADD CONSTRAINT deletion_requests_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES auth.users (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_auth_deletion_requests_user_id
    ON auth.deletion_requests(user_id);


ALTER TABLE IF EXISTS auth.sellers
    ADD CONSTRAINT sellers_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES auth.users (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_auth_sellers_user_id
    ON auth.sellers(user_id);


ALTER TABLE IF EXISTS auth.sub_agents
    ADD CONSTRAINT sub_agents_agency_id_fkey FOREIGN KEY (agency_id)
    REFERENCES auth.agencies (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS ix_sub_agents_agency_id
    ON auth.sub_agents(agency_id);


ALTER TABLE IF EXISTS auth.sub_agents
    ADD CONSTRAINT sub_agents_user_id_fkey FOREIGN KEY (user_id)
    REFERENCES auth.users (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS sub_agents_user_id_key
    ON auth.sub_agents(user_id);


ALTER TABLE IF EXISTS integration.refund_requests
    ADD CONSTRAINT refund_requests_transaction_id_fkey FOREIGN KEY (transaction_id)
    REFERENCES integration.transactions (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS refund_requests_transaction_id_key
    ON integration.refund_requests(transaction_id);


ALTER TABLE IF EXISTS kyc.kyc_data
    ADD CONSTRAINT kyc_data_kyc_template_id_fkey FOREIGN KEY (kyc_template_id)
    REFERENCES kyc.kyc_templates (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE RESTRICT;
CREATE INDEX IF NOT EXISTS ix_kyc_kyc_data_kyc_template_id
    ON kyc.kyc_data(kyc_template_id);


ALTER TABLE IF EXISTS kyc.kyc_scores
    ADD CONSTRAINT kyc_scores_kyc_data_id_fkey FOREIGN KEY (kyc_data_id)
    REFERENCES kyc.kyc_data (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS uq_kyc_scores_kyc_data_id
    ON kyc.kyc_scores(kyc_data_id);


ALTER TABLE IF EXISTS listing.appointment_no_show_requests
    ADD CONSTRAINT appointment_no_show_requests_appointment_id_fkey FOREIGN KEY (appointment_id)
    REFERENCES listing.viewing_appointments (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS uq_no_show_one_pending_per_appointment
    ON listing.appointment_no_show_requests(appointment_id);


ALTER TABLE IF EXISTS listing.duplicate_detections
    ADD CONSTRAINT duplicate_detections_duplicate_listing_id_fkey FOREIGN KEY (duplicate_listing_id)
    REFERENCES listing.listings (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION;
CREATE INDEX IF NOT EXISTS ix_listing_duplicate_detections_duplicate_listing_id
    ON listing.duplicate_detections(duplicate_listing_id);


ALTER TABLE IF EXISTS listing.duplicate_detections
    ADD CONSTRAINT duplicate_detections_primary_listing_id_fkey FOREIGN KEY (primary_listing_id)
    REFERENCES listing.listings (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION;
CREATE INDEX IF NOT EXISTS ix_listing_duplicate_detections_primary_listing_id
    ON listing.duplicate_detections(primary_listing_id);


ALTER TABLE IF EXISTS listing.listing_amenities
    ADD CONSTRAINT listing_amenities_listing_id_fkey FOREIGN KEY (listing_id)
    REFERENCES listing.listings (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION;


ALTER TABLE IF EXISTS listing.listing_media
    ADD CONSTRAINT listing_media_listing_id_fkey FOREIGN KEY (listing_id)
    REFERENCES listing.listings (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION;
CREATE INDEX IF NOT EXISTS ix_listing_listing_media_listing_id
    ON listing.listing_media(listing_id);


ALTER TABLE IF EXISTS listing.listing_quality_scores
    ADD CONSTRAINT listing_quality_scores_listing_id_fkey FOREIGN KEY (listing_id)
    REFERENCES listing.listings (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS uq_listing_quality_score_listing_id
    ON listing.listing_quality_scores(listing_id);


ALTER TABLE IF EXISTS listing.listing_views
    ADD CONSTRAINT listing_views_listing_id_fkey FOREIGN KEY (listing_id)
    REFERENCES listing.listings (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE NO ACTION;


ALTER TABLE IF EXISTS review.ticket_attachments
    ADD CONSTRAINT ticket_attachments_ticket_id_fkey FOREIGN KEY (ticket_id)
    REFERENCES review.tickets (id) MATCH SIMPLE
    ON UPDATE NO ACTION
    ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS ix_ticket_attachments_ticket_id
    ON review.ticket_attachments(ticket_id);

END;