export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      ab_test_events: {
        Row: {
          created_at: string | null
          event_type: string
          experiment_id: string
          id: string
          metadata: Json | null
          session_id: string | null
          user_id: string | null
          variant_id: string
        }
        Insert: {
          created_at?: string | null
          event_type: string
          experiment_id: string
          id?: string
          metadata?: Json | null
          session_id?: string | null
          user_id?: string | null
          variant_id: string
        }
        Update: {
          created_at?: string | null
          event_type?: string
          experiment_id?: string
          id?: string
          metadata?: Json | null
          session_id?: string | null
          user_id?: string | null
          variant_id?: string
        }
        Relationships: []
      }
      account_members: {
        Row: {
          account_id: string
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          user_id: string
        }
        Insert: {
          account_id: string
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          account_id?: string
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_members_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      accounts: {
        Row: {
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      admin_access_tokens: {
        Row: {
          created_at: string | null
          created_by: string | null
          expires_at: string
          id: string
          token_hash: string
          used_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          expires_at: string
          id?: string
          token_hash: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          expires_at?: string
          id?: string
          token_hash?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      admin_audit_log: {
        Row: {
          action: string
          details: Json | null
          id: string
          ip_address: unknown
          target: string | null
          ts: string | null
          user_agent: string | null
          user_id: string
        }
        Insert: {
          action: string
          details?: Json | null
          id?: string
          ip_address?: unknown
          target?: string | null
          ts?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action?: string
          details?: Json | null
          id?: string
          ip_address?: unknown
          target?: string | null
          ts?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      admin_sessions: {
        Row: {
          expires_at: string
          id: string
          ip_address: unknown
          issued_at: string | null
          last_activity_at: string | null
          revoked_at: string | null
          revoked_reason: string | null
          token_id: string | null
          user_agent: string | null
          user_id: string
        }
        Insert: {
          expires_at: string
          id?: string
          ip_address?: unknown
          issued_at?: string | null
          last_activity_at?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          token_id?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          expires_at?: string
          id?: string
          ip_address?: unknown
          issued_at?: string | null
          last_activity_at?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          token_id?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_admin_sessions_token"
            columns: ["token_id"]
            isOneToOne: false
            referencedRelation: "admin_access_tokens"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_cache: {
        Row: {
          cache_key: string
          cache_type: string
          created_at: string | null
          expires_at: string
          hit_count: number | null
          id: string
          last_hit_at: string | null
          params_hash: string
          response_data: Json
        }
        Insert: {
          cache_key: string
          cache_type: string
          created_at?: string | null
          expires_at: string
          hit_count?: number | null
          id?: string
          last_hit_at?: string | null
          params_hash: string
          response_data: Json
        }
        Update: {
          cache_key?: string
          cache_type?: string
          created_at?: string | null
          expires_at?: string
          hit_count?: number | null
          id?: string
          last_hit_at?: string | null
          params_hash?: string
          response_data?: Json
        }
        Relationships: []
      }
      agent_citations: {
        Row: {
          context: string | null
          created_at: string | null
          id: string
          run_id: string | null
          section_ref: string | null
          snippet: string | null
          source_id: string | null
          source_type: string
        }
        Insert: {
          context?: string | null
          created_at?: string | null
          id?: string
          run_id?: string | null
          section_ref?: string | null
          snippet?: string | null
          source_id?: string | null
          source_type: string
        }
        Update: {
          context?: string | null
          created_at?: string | null
          id?: string
          run_id?: string | null
          section_ref?: string | null
          snippet?: string | null
          source_id?: string | null
          source_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_citations_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "agent_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_error_log: {
        Row: {
          error_message: string | null
          error_type: string | null
          id: string
          intent: string | null
          question: string | null
          run_id: string | null
          stack_trace: string | null
          timestamp: string | null
          user_id: string | null
          verticals: string[] | null
        }
        Insert: {
          error_message?: string | null
          error_type?: string | null
          id?: string
          intent?: string | null
          question?: string | null
          run_id?: string | null
          stack_trace?: string | null
          timestamp?: string | null
          user_id?: string | null
          verticals?: string[] | null
        }
        Update: {
          error_message?: string | null
          error_type?: string | null
          id?: string
          intent?: string | null
          question?: string | null
          run_id?: string | null
          stack_trace?: string | null
          timestamp?: string | null
          user_id?: string | null
          verticals?: string[] | null
        }
        Relationships: []
      }
      agent_events: {
        Row: {
          agent_name: string
          event_type: string | null
          id: string
          payload: Json | null
          run_id: string | null
          step_number: number | null
          timestamp: string | null
        }
        Insert: {
          agent_name: string
          event_type?: string | null
          id?: string
          payload?: Json | null
          run_id?: string | null
          step_number?: number | null
          timestamp?: string | null
        }
        Update: {
          agent_name?: string
          event_type?: string | null
          id?: string
          payload?: Json | null
          run_id?: string | null
          step_number?: number | null
          timestamp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_events_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "agent_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_feedback: {
        Row: {
          comment: string | null
          created_at: string | null
          id: string
          issue_type: string | null
          message_content: string | null
          metadata: Json | null
          rating: number | null
          reported_issue: boolean | null
          run_id: string | null
          user_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string | null
          id?: string
          issue_type?: string | null
          message_content?: string | null
          metadata?: Json | null
          rating?: number | null
          reported_issue?: boolean | null
          run_id?: string | null
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          id?: string
          issue_type?: string | null
          message_content?: string | null
          metadata?: Json | null
          rating?: number | null
          reported_issue?: boolean | null
          run_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_feedback_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "agent_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_runs: {
        Row: {
          completed_at: string | null
          confidence: number | null
          conversation_id: string | null
          cost_usd: number | null
          id: string
          intent: string | null
          metadata: Json | null
          patient_id: string | null
          root_agent: string
          started_at: string | null
          status: string | null
          tokens_used: number | null
          user_id: string | null
          vertical: string | null
        }
        Insert: {
          completed_at?: string | null
          confidence?: number | null
          conversation_id?: string | null
          cost_usd?: number | null
          id?: string
          intent?: string | null
          metadata?: Json | null
          patient_id?: string | null
          root_agent: string
          started_at?: string | null
          status?: string | null
          tokens_used?: number | null
          user_id?: string | null
          vertical?: string | null
        }
        Update: {
          completed_at?: string | null
          confidence?: number | null
          conversation_id?: string | null
          cost_usd?: number | null
          id?: string
          intent?: string | null
          metadata?: Json | null
          patient_id?: string | null
          root_agent?: string
          started_at?: string | null
          status?: string | null
          tokens_used?: number | null
          user_id?: string | null
          vertical?: string | null
        }
        Relationships: []
      }
      agent_traces: {
        Row: {
          confidence: number | null
          created_at: string | null
          id: string
          intent: string | null
          request_id: string
          steps: Json
          tokens_used: number | null
          tool_calls_used: number | null
          trace_id: string
          verdict: string | null
        }
        Insert: {
          confidence?: number | null
          created_at?: string | null
          id?: string
          intent?: string | null
          request_id: string
          steps?: Json
          tokens_used?: number | null
          tool_calls_used?: number | null
          trace_id: string
          verdict?: string | null
        }
        Update: {
          confidence?: number | null
          created_at?: string | null
          id?: string
          intent?: string | null
          request_id?: string
          steps?: Json
          tokens_used?: number | null
          tool_calls_used?: number | null
          trace_id?: string
          verdict?: string | null
        }
        Relationships: []
      }
      ai_extractions: {
        Row: {
          confidence: number | null
          created_at: string
          extraction_type: string
          id: string
          raw_extraction: Json
          review_required: boolean | null
          reviewed_at: string | null
          reviewed_by: string | null
          user_id: string
        }
        Insert: {
          confidence?: number | null
          created_at?: string
          extraction_type: string
          id?: string
          raw_extraction: Json
          review_required?: boolean | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          user_id: string
        }
        Update: {
          confidence?: number | null
          created_at?: string
          extraction_type?: string
          id?: string
          raw_extraction?: Json
          review_required?: boolean | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_feedback: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          rating: number
          target: string
          target_id: string
          user_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          rating: number
          target: string
          target_id: string
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          rating?: number
          target?: string
          target_id?: string
          user_id?: string
        }
        Relationships: []
      }
      api_rate_limits: {
        Row: {
          created_at: string | null
          endpoint: string
          id: string
          request_count: number | null
          user_id: string | null
          window_start: string | null
        }
        Insert: {
          created_at?: string | null
          endpoint: string
          id?: string
          request_count?: number | null
          user_id?: string | null
          window_start?: string | null
        }
        Update: {
          created_at?: string | null
          endpoint?: string
          id?: string
          request_count?: number | null
          user_id?: string | null
          window_start?: string | null
        }
        Relationships: []
      }
      app_events: {
        Row: {
          business_id: string | null
          category: string
          event: string
          id: string
          labels: Json
          metrics: Json
          pii_level: string
          session_id: string | null
          severity: string
          span_id: string | null
          trace_id: string | null
          ts: string
          user_id: string | null
        }
        Insert: {
          business_id?: string | null
          category: string
          event: string
          id?: string
          labels?: Json
          metrics?: Json
          pii_level?: string
          session_id?: string | null
          severity?: string
          span_id?: string | null
          trace_id?: string | null
          ts?: string
          user_id?: string | null
        }
        Update: {
          business_id?: string | null
          category?: string
          event?: string
          id?: string
          labels?: Json
          metrics?: Json
          pii_level?: string
          session_id?: string | null
          severity?: string
          span_id?: string | null
          trace_id?: string | null
          ts?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_app_events_business"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      app_settings: {
        Row: {
          created_at: string
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          created_at?: string
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          created_at?: string
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      appointments: {
        Row: {
          appointment_date: string
          appointment_type: string
          created_at: string
          id: string
          notes: string | null
          provider_id: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          appointment_date: string
          appointment_type: string
          created_at?: string
          id?: string
          notes?: string | null
          provider_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          appointment_date?: string
          appointment_type?: string
          created_at?: string
          id?: string
          notes?: string | null
          provider_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "healthcare_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_appointments_provider_id"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_appointments_provider_id"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "v_providers_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_appointments_user_id"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      attribution_reports: {
        Row: {
          appointment_date: string | null
          appointment_id: string | null
          confirmed_at: string | null
          conversion_source: string | null
          created_at: string
          id: string
          patient_value: number | null
          provider_id: string | null
          revenue_reported: number | null
          user_id: string | null
        }
        Insert: {
          appointment_date?: string | null
          appointment_id?: string | null
          confirmed_at?: string | null
          conversion_source?: string | null
          created_at?: string
          id?: string
          patient_value?: number | null
          provider_id?: string | null
          revenue_reported?: number | null
          user_id?: string | null
        }
        Update: {
          appointment_date?: string | null
          appointment_id?: string | null
          confirmed_at?: string | null
          conversion_source?: string | null
          created_at?: string
          id?: string
          patient_value?: number | null
          provider_id?: string | null
          revenue_reported?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attribution_reports_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attribution_reports_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "business_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string | null
          created_at: string
          entity: string
          entity_id: string | null
          id: string
          impersonated_by: string | null
          metadata: Json | null
          new_values: Json | null
          old_values: Json | null
          portal: string | null
        }
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          entity: string
          entity_id?: string | null
          id?: string
          impersonated_by?: string | null
          metadata?: Json | null
          new_values?: Json | null
          old_values?: Json | null
          portal?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string | null
          created_at?: string
          entity?: string
          entity_id?: string | null
          id?: string
          impersonated_by?: string | null
          metadata?: Json | null
          new_values?: Json | null
          old_values?: Json | null
          portal?: string | null
        }
        Relationships: []
      }
      biomarker_trends: {
        Row: {
          classification: string
          created_at: string | null
          current_test_date: string | null
          current_unit: string | null
          current_value: number | null
          health_momentum_contribution: number | null
          id: string
          marker_name: string
          marker_registry_id: string | null
          metadata: Json | null
          previous_test_date: string | null
          previous_unit: string | null
          previous_value: number | null
          range_status_change: string | null
          trend_direction: string
          trend_magnitude: string | null
          trend_summary: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          classification: string
          created_at?: string | null
          current_test_date?: string | null
          current_unit?: string | null
          current_value?: number | null
          health_momentum_contribution?: number | null
          id?: string
          marker_name: string
          marker_registry_id?: string | null
          metadata?: Json | null
          previous_test_date?: string | null
          previous_unit?: string | null
          previous_value?: number | null
          range_status_change?: string | null
          trend_direction: string
          trend_magnitude?: string | null
          trend_summary?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          classification?: string
          created_at?: string | null
          current_test_date?: string | null
          current_unit?: string | null
          current_value?: number | null
          health_momentum_contribution?: number | null
          id?: string
          marker_name?: string
          marker_registry_id?: string | null
          metadata?: Json | null
          previous_test_date?: string | null
          previous_unit?: string | null
          previous_value?: number | null
          range_status_change?: string | null
          trend_direction?: string
          trend_magnitude?: string | null
          trend_summary?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "biomarker_trends_marker_registry_id_fkey"
            columns: ["marker_registry_id"]
            isOneToOne: false
            referencedRelation: "blood_marker_registry"
            referencedColumns: ["id"]
          },
        ]
      }
      blood_marker_registry: {
        Row: {
          aliases: string[] | null
          category: string
          created_at: string
          description: string | null
          display_category: string | null
          display_order: number | null
          id: string
          interpretation_guidelines: string | null
          is_active: boolean | null
          loinc_codes: string[] | null
          marker_name: string
          metadata: Json | null
          normal_range_data: Json
          optimal_range_data: Json | null
          related_systems: string[] | null
          standard_unit: string | null
          updated_at: string
        }
        Insert: {
          aliases?: string[] | null
          category: string
          created_at?: string
          description?: string | null
          display_category?: string | null
          display_order?: number | null
          id?: string
          interpretation_guidelines?: string | null
          is_active?: boolean | null
          loinc_codes?: string[] | null
          marker_name: string
          metadata?: Json | null
          normal_range_data?: Json
          optimal_range_data?: Json | null
          related_systems?: string[] | null
          standard_unit?: string | null
          updated_at?: string
        }
        Update: {
          aliases?: string[] | null
          category?: string
          created_at?: string
          description?: string | null
          display_category?: string | null
          display_order?: number | null
          id?: string
          interpretation_guidelines?: string | null
          is_active?: boolean | null
          loinc_codes?: string[] | null
          marker_name?: string
          metadata?: Json | null
          normal_range_data?: Json
          optimal_range_data?: Json | null
          related_systems?: string[] | null
          standard_unit?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      business_applications: {
        Row: {
          business_name: string
          business_type: string | null
          created_at: string
          description: string | null
          email: string
          id: string
          phone: string | null
          updated_at: string
          user_id: string | null
          verification_notes: string | null
          verification_status: string | null
          verified_at: string | null
          verified_by: string | null
          website: string
        }
        Insert: {
          business_name: string
          business_type?: string | null
          created_at?: string
          description?: string | null
          email: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id?: string | null
          verification_notes?: string | null
          verification_status?: string | null
          verified_at?: string | null
          verified_by?: string | null
          website: string
        }
        Update: {
          business_name?: string
          business_type?: string | null
          created_at?: string
          description?: string | null
          email?: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id?: string | null
          verification_notes?: string | null
          verification_status?: string | null
          verified_at?: string | null
          verified_by?: string | null
          website?: string
        }
        Relationships: []
      }
      business_profiles: {
        Row: {
          business_name: string
          created_at: string | null
          domain_email: string | null
          id: string
          industry: string | null
          invite_code: string | null
          invited_by: string | null
          onboarding_completed_at: string | null
          role: string | null
          team_size: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          business_name: string
          created_at?: string | null
          domain_email?: string | null
          id?: string
          industry?: string | null
          invite_code?: string | null
          invited_by?: string | null
          onboarding_completed_at?: string | null
          role?: string | null
          team_size?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          business_name?: string
          created_at?: string | null
          domain_email?: string | null
          id?: string
          industry?: string | null
          invite_code?: string | null
          invited_by?: string | null
          onboarding_completed_at?: string | null
          role?: string | null
          team_size?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      business_providers: {
        Row: {
          accepted_insurance_plans: string[] | null
          address: string | null
          application_id: string | null
          business_category: string | null
          business_name: string
          business_type: string
          city: string | null
          created_at: string
          credits_remaining: number | null
          email: string | null
          geo: unknown
          id: string
          is_verified: boolean | null
          latitude: number | null
          longitude: number | null
          phone: string | null
          search_vector: unknown
          service_radius_miles: number | null
          specialties: string[] | null
          state: string | null
          subscription_end_date: string | null
          subscription_status: string | null
          subscription_tier: string | null
          updated_at: string
          user_id: string | null
          website: string | null
          zip_code: string | null
        }
        Insert: {
          accepted_insurance_plans?: string[] | null
          address?: string | null
          application_id?: string | null
          business_category?: string | null
          business_name: string
          business_type: string
          city?: string | null
          created_at?: string
          credits_remaining?: number | null
          email?: string | null
          geo?: unknown
          id?: string
          is_verified?: boolean | null
          latitude?: number | null
          longitude?: number | null
          phone?: string | null
          search_vector?: unknown
          service_radius_miles?: number | null
          specialties?: string[] | null
          state?: string | null
          subscription_end_date?: string | null
          subscription_status?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
          website?: string | null
          zip_code?: string | null
        }
        Update: {
          accepted_insurance_plans?: string[] | null
          address?: string | null
          application_id?: string | null
          business_category?: string | null
          business_name?: string
          business_type?: string
          city?: string | null
          created_at?: string
          credits_remaining?: number | null
          email?: string | null
          geo?: unknown
          id?: string
          is_verified?: boolean | null
          latitude?: number | null
          longitude?: number | null
          phone?: string | null
          search_vector?: unknown
          service_radius_miles?: number | null
          specialties?: string[] | null
          state?: string | null
          subscription_end_date?: string | null
          subscription_status?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
          website?: string | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_providers_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "business_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      care_delegations: {
        Row: {
          access_level: string
          created_at: string
          delegate_email: string
          delegate_id: string | null
          expires_at: string | null
          granted_at: string
          grantor_id: string
          id: string
          status: string
          updated_at: string
        }
        Insert: {
          access_level: string
          created_at?: string
          delegate_email: string
          delegate_id?: string | null
          expires_at?: string | null
          granted_at?: string
          grantor_id: string
          id?: string
          status?: string
          updated_at?: string
        }
        Update: {
          access_level?: string
          created_at?: string
          delegate_email?: string
          delegate_id?: string | null
          expires_at?: string | null
          granted_at?: string
          grantor_id?: string
          id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      care_gaps: {
        Row: {
          closed_at: string | null
          created_at: string | null
          due_date: string | null
          gap_type: string | null
          guideline_ref: string | null
          id: string
          metadata: Json | null
          patient_id: string
          status: string | null
          vertical: string | null
        }
        Insert: {
          closed_at?: string | null
          created_at?: string | null
          due_date?: string | null
          gap_type?: string | null
          guideline_ref?: string | null
          id?: string
          metadata?: Json | null
          patient_id: string
          status?: string | null
          vertical?: string | null
        }
        Update: {
          closed_at?: string | null
          created_at?: string | null
          due_date?: string | null
          gap_type?: string | null
          guideline_ref?: string | null
          id?: string
          metadata?: Json | null
          patient_id?: string
          status?: string | null
          vertical?: string | null
        }
        Relationships: []
      }
      category_consolidation_map: {
        Row: {
          created_at: string | null
          display_category: string
          id: string
          notes: string | null
          original_category: string
        }
        Insert: {
          created_at?: string | null
          display_category: string
          id?: string
          notes?: string | null
          original_category: string
        }
        Update: {
          created_at?: string | null
          display_category?: string
          id?: string
          notes?: string | null
          original_category?: string
        }
        Relationships: []
      }
      chat_sessions: {
        Row: {
          created_at: string
          id: string
          messages: Json | null
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          messages?: Json | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          messages?: Json | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      claims: {
        Row: {
          amount: number
          claim_number: string
          created_at: string
          description: string | null
          documents: Json | null
          external_id: string | null
          id: string
          policy_id: string
          provider_id: string | null
          raw_data: Json | null
          service_date: string
          source: string | null
          status: Database["public"]["Enums"]["claim_status"]
          submitted_date: string
          updated_at: string
          user_id: string
        }
        Insert: {
          amount: number
          claim_number: string
          created_at?: string
          description?: string | null
          documents?: Json | null
          external_id?: string | null
          id?: string
          policy_id: string
          provider_id?: string | null
          raw_data?: Json | null
          service_date: string
          source?: string | null
          status?: Database["public"]["Enums"]["claim_status"]
          submitted_date?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          claim_number?: string
          created_at?: string
          description?: string | null
          documents?: Json | null
          external_id?: string | null
          id?: string
          policy_id?: string
          provider_id?: string | null
          raw_data?: Json | null
          service_date?: string
          source?: string | null
          status?: Database["public"]["Enums"]["claim_status"]
          submitted_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "claims_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "insurance_policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "claims_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "healthcare_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      classification_logs: {
        Row: {
          agreement: boolean | null
          id: string
          llm_confidence: number | null
          llm_intent: string | null
          question: string
          regex_confidence: number | null
          regex_intent: string | null
          timestamp: string | null
          user_id: string | null
        }
        Insert: {
          agreement?: boolean | null
          id?: string
          llm_confidence?: number | null
          llm_intent?: string | null
          question: string
          regex_confidence?: number | null
          regex_intent?: string | null
          timestamp?: string | null
          user_id?: string | null
        }
        Update: {
          agreement?: boolean | null
          id?: string
          llm_confidence?: number | null
          llm_intent?: string | null
          question?: string
          regex_confidence?: number | null
          regex_intent?: string | null
          timestamp?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      companies: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      consent_scope_rules: {
        Row: {
          allow: boolean
          code_system: string | null
          code_value: string | null
          consent_id: string | null
          created_at: string | null
          id: string
          resource_type: string | null
          vertical: string | null
        }
        Insert: {
          allow?: boolean
          code_system?: string | null
          code_value?: string | null
          consent_id?: string | null
          created_at?: string | null
          id?: string
          resource_type?: string | null
          vertical?: string | null
        }
        Update: {
          allow?: boolean
          code_system?: string | null
          code_value?: string | null
          consent_id?: string | null
          created_at?: string | null
          id?: string
          resource_type?: string | null
          vertical?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consent_scope_rules_consent_id_fkey"
            columns: ["consent_id"]
            isOneToOne: false
            referencedRelation: "fhir_consents"
            referencedColumns: ["id"]
          },
        ]
      }
      cost_estimates: {
        Row: {
          assumptions: Json | null
          citations: Json | null
          codes: string[] | null
          created_at: string | null
          deductible_remaining: number | null
          estimated_allowed: number | null
          expires_at: string | null
          id: string
          network_tier: string | null
          oop_remaining: number | null
          patient_id: string
          patient_liability: number | null
          plan_liability: number | null
        }
        Insert: {
          assumptions?: Json | null
          citations?: Json | null
          codes?: string[] | null
          created_at?: string | null
          deductible_remaining?: number | null
          estimated_allowed?: number | null
          expires_at?: string | null
          id?: string
          network_tier?: string | null
          oop_remaining?: number | null
          patient_id: string
          patient_liability?: number | null
          plan_liability?: number | null
        }
        Update: {
          assumptions?: Json | null
          citations?: Json | null
          codes?: string[] | null
          created_at?: string | null
          deductible_remaining?: number | null
          estimated_allowed?: number | null
          expires_at?: string | null
          id?: string
          network_tier?: string | null
          oop_remaining?: number | null
          patient_id?: string
          patient_liability?: number | null
          plan_liability?: number | null
        }
        Relationships: []
      }
      eligibility_snapshots: {
        Row: {
          active_from: string | null
          active_to: string | null
          check_date: string
          created_at: string | null
          eligible: boolean | null
          id: string
          network_tier: string | null
          patient_id: string
          pcp_required: boolean | null
          plan_id: string | null
          raw_payload: Json | null
          source: string | null
        }
        Insert: {
          active_from?: string | null
          active_to?: string | null
          check_date: string
          created_at?: string | null
          eligible?: boolean | null
          id?: string
          network_tier?: string | null
          patient_id: string
          pcp_required?: boolean | null
          plan_id?: string | null
          raw_payload?: Json | null
          source?: string | null
        }
        Update: {
          active_from?: string | null
          active_to?: string | null
          check_date?: string
          created_at?: string | null
          eligible?: boolean | null
          id?: string
          network_tier?: string | null
          patient_id?: string
          pcp_required?: boolean | null
          plan_id?: string | null
          raw_payload?: Json | null
          source?: string | null
        }
        Relationships: []
      }
      engagement_metrics: {
        Row: {
          created_at: string
          id: string
          metadata: Json | null
          metric_type: string
          provider_id: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          metadata?: Json | null
          metric_type: string
          provider_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: Json | null
          metric_type?: string
          provider_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "engagement_metrics_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "business_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      family_access_audit: {
        Row: {
          accessed_at: string | null
          accessed_data_type: string
          id: string
          ip_address: unknown
          owner_id: string
          user_agent: string | null
          viewer_id: string
        }
        Insert: {
          accessed_at?: string | null
          accessed_data_type: string
          id?: string
          ip_address?: unknown
          owner_id: string
          user_agent?: string | null
          viewer_id: string
        }
        Update: {
          accessed_at?: string | null
          accessed_data_type?: string
          id?: string
          ip_address?: unknown
          owner_id?: string
          user_agent?: string | null
          viewer_id?: string
        }
        Relationships: []
      }
      family_access_permissions: {
        Row: {
          can_view_appointments: boolean | null
          can_view_benefits: boolean | null
          can_view_bills: boolean | null
          can_view_full_record: boolean | null
          can_view_labs: boolean | null
          can_view_prescriptions: boolean | null
          created_at: string | null
          id: string
          owner_user_id: string
          updated_at: string | null
          viewer_user_id: string
        }
        Insert: {
          can_view_appointments?: boolean | null
          can_view_benefits?: boolean | null
          can_view_bills?: boolean | null
          can_view_full_record?: boolean | null
          can_view_labs?: boolean | null
          can_view_prescriptions?: boolean | null
          created_at?: string | null
          id?: string
          owner_user_id: string
          updated_at?: string | null
          viewer_user_id: string
        }
        Update: {
          can_view_appointments?: boolean | null
          can_view_benefits?: boolean | null
          can_view_bills?: boolean | null
          can_view_full_record?: boolean | null
          can_view_labs?: boolean | null
          can_view_prescriptions?: boolean | null
          created_at?: string | null
          id?: string
          owner_user_id?: string
          updated_at?: string | null
          viewer_user_id?: string
        }
        Relationships: []
      }
      family_admin_roles: {
        Row: {
          assigned_at: string | null
          id: string
          is_family_admin: boolean | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          assigned_at?: string | null
          id?: string
          is_family_admin?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          assigned_at?: string | null
          id?: string
          is_family_admin?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      family_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          expires_at: string
          id: string
          invitation_token: string
          invited_at: string
          invitee_email: string
          inviter_user_id: string
          relationship_type: string
          status: string
          updated_at: string
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          invitation_token?: string
          invited_at?: string
          invitee_email: string
          inviter_user_id: string
          relationship_type?: string
          status?: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          invitation_token?: string
          invited_at?: string
          invitee_email?: string
          inviter_user_id?: string
          relationship_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      family_members: {
        Row: {
          added_at: string
          created_at: string
          family_member_user_id: string
          id: string
          primary_user_id: string
          relationship_type: string
          updated_at: string
        }
        Insert: {
          added_at?: string
          created_at?: string
          family_member_user_id: string
          id?: string
          primary_user_id: string
          relationship_type?: string
          updated_at?: string
        }
        Update: {
          added_at?: string
          created_at?: string
          family_member_user_id?: string
          id?: string
          primary_user_id?: string
          relationship_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      fhir_audit_events: {
        Row: {
          action: string | null
          category: string
          created_at: string
          fhir: Json
          id: string
          parent_span_id: string | null
          recorded: string
          session_id: string | null
          severity: string | null
          span_id: string | null
          trace_id: string | null
          user_journey_id: string | null
        }
        Insert: {
          action?: string | null
          category: string
          created_at?: string
          fhir: Json
          id?: string
          parent_span_id?: string | null
          recorded?: string
          session_id?: string | null
          severity?: string | null
          span_id?: string | null
          trace_id?: string | null
          user_journey_id?: string | null
        }
        Update: {
          action?: string | null
          category?: string
          created_at?: string
          fhir?: Json
          id?: string
          parent_span_id?: string | null
          recorded?: string
          session_id?: string | null
          severity?: string | null
          span_id?: string | null
          trace_id?: string | null
          user_journey_id?: string | null
        }
        Relationships: []
      }
      fhir_consents: {
        Row: {
          created_at: string
          expiry_date: string | null
          fhir: Json
          grace_period_days: number | null
          id: string
          patient_id: string
          purpose: string
          revoked_at: string | null
          revoked_reason: string | null
          scope: string
          status: string
        }
        Insert: {
          created_at?: string
          expiry_date?: string | null
          fhir: Json
          grace_period_days?: number | null
          id?: string
          patient_id: string
          purpose: string
          revoked_at?: string | null
          revoked_reason?: string | null
          scope: string
          status?: string
        }
        Update: {
          created_at?: string
          expiry_date?: string | null
          fhir?: Json
          grace_period_days?: number | null
          id?: string
          patient_id?: string
          purpose?: string
          revoked_at?: string | null
          revoked_reason?: string | null
          scope?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "fhir_consents_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "fhir_patients"
            referencedColumns: ["id"]
          },
        ]
      }
      fhir_observations: {
        Row: {
          category: string
          code: string
          code_system: string
          created_at: string
          effective_at: string
          fhir: Json
          id: string
          patient_id: string
          status: string
          value_num: number | null
          value_unit: string | null
        }
        Insert: {
          category: string
          code: string
          code_system: string
          created_at?: string
          effective_at: string
          fhir: Json
          id?: string
          patient_id: string
          status?: string
          value_num?: number | null
          value_unit?: string | null
        }
        Update: {
          category?: string
          code?: string
          code_system?: string
          created_at?: string
          effective_at?: string
          fhir?: Json
          id?: string
          patient_id?: string
          status?: string
          value_num?: number | null
          value_unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fhir_observations_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "fhir_patients"
            referencedColumns: ["id"]
          },
        ]
      }
      fhir_patients: {
        Row: {
          created_at: string
          dob: string | null
          fhir: Json
          id: string
          mrn: string | null
          name_search: unknown
          updated_at: string
        }
        Insert: {
          created_at?: string
          dob?: string | null
          fhir: Json
          id?: string
          mrn?: string | null
          name_search?: unknown
          updated_at?: string
        }
        Update: {
          created_at?: string
          dob?: string | null
          fhir?: Json
          id?: string
          mrn?: string | null
          name_search?: unknown
          updated_at?: string
        }
        Relationships: []
      }
      formulary: {
        Row: {
          alternatives: string[] | null
          drug_name: string | null
          id: string
          ndc: string | null
          pa_required: boolean | null
          plan_id: string | null
          step_therapy: Json | null
          tier: number | null
          updated_at: string | null
        }
        Insert: {
          alternatives?: string[] | null
          drug_name?: string | null
          id?: string
          ndc?: string | null
          pa_required?: boolean | null
          plan_id?: string | null
          step_therapy?: Json | null
          tier?: number | null
          updated_at?: string | null
        }
        Update: {
          alternatives?: string[] | null
          drug_name?: string | null
          id?: string
          ndc?: string | null
          pa_required?: boolean | null
          plan_id?: string | null
          step_therapy?: Json | null
          tier?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      geodata_postal_codes: {
        Row: {
          city: string | null
          created_at: string
          latitude: number
          longitude: number
          postal_code: string
          state: string | null
        }
        Insert: {
          city?: string | null
          created_at?: string
          latitude: number
          longitude: number
          postal_code: string
          state?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string
          latitude?: number
          longitude?: number
          postal_code?: string
          state?: string | null
        }
        Relationships: []
      }
      health_metrics: {
        Row: {
          created_at: string | null
          id: string
          lab_result_id: string | null
          marker_registry_id: string | null
          source_vertical: string | null
          test_date: string
          test_name: string
          test_unit: string | null
          test_value: number
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          lab_result_id?: string | null
          marker_registry_id?: string | null
          source_vertical?: string | null
          test_date: string
          test_name: string
          test_unit?: string | null
          test_value: number
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          lab_result_id?: string | null
          marker_registry_id?: string | null
          source_vertical?: string | null
          test_date?: string
          test_name?: string
          test_unit?: string | null
          test_value?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "health_metrics_lab_result_id_fkey"
            columns: ["lab_result_id"]
            isOneToOne: true
            referencedRelation: "lab_results"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "health_metrics_marker_registry_id_fkey"
            columns: ["marker_registry_id"]
            isOneToOne: false
            referencedRelation: "blood_marker_registry"
            referencedColumns: ["id"]
          },
        ]
      }
      health_record_notifications: {
        Row: {
          created_at: string
          email_sent: boolean
          id: string
          is_read: boolean
          notification_type: string
          patient_id: string
          record_id: string
        }
        Insert: {
          created_at?: string
          email_sent?: boolean
          id?: string
          is_read?: boolean
          notification_type: string
          patient_id: string
          record_id: string
        }
        Update: {
          created_at?: string
          email_sent?: boolean
          id?: string
          is_read?: boolean
          notification_type?: string
          patient_id?: string
          record_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "health_record_notifications_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "health_record_notifications_record_id_fkey"
            columns: ["record_id"]
            isOneToOne: false
            referencedRelation: "health_records"
            referencedColumns: ["id"]
          },
        ]
      }
      health_records: {
        Row: {
          appointment_id: string | null
          category: string
          created_at: string
          deleted_at: string | null
          embedding: string | null
          file_hash: string | null
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          id: string
          is_duplicate_of: string | null
          is_visible: boolean
          metadata: Json | null
          notes: string | null
          ocr_text: string | null
          patient_id: string
          prescription_id: string | null
          provider_id: string | null
          provider_type: string
          tags: string[] | null
          text_hash: string | null
          updated_at: string
          upload_date: string
          uploaded_by_provider_name: string | null
          version: number | null
          version_number: number
        }
        Insert: {
          appointment_id?: string | null
          category: string
          created_at?: string
          deleted_at?: string | null
          embedding?: string | null
          file_hash?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          is_duplicate_of?: string | null
          is_visible?: boolean
          metadata?: Json | null
          notes?: string | null
          ocr_text?: string | null
          patient_id: string
          prescription_id?: string | null
          provider_id?: string | null
          provider_type: string
          tags?: string[] | null
          text_hash?: string | null
          updated_at?: string
          upload_date?: string
          uploaded_by_provider_name?: string | null
          version?: number | null
          version_number?: number
        }
        Update: {
          appointment_id?: string | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          embedding?: string | null
          file_hash?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          is_duplicate_of?: string | null
          is_visible?: boolean
          metadata?: Json | null
          notes?: string | null
          ocr_text?: string | null
          patient_id?: string
          prescription_id?: string | null
          provider_id?: string | null
          provider_type?: string
          tags?: string[] | null
          text_hash?: string | null
          updated_at?: string
          upload_date?: string
          uploaded_by_provider_name?: string | null
          version?: number | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "health_records_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "health_records_is_duplicate_of_fkey"
            columns: ["is_duplicate_of"]
            isOneToOne: false
            referencedRelation: "health_records"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "health_records_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "health_records_prescription_id_fkey"
            columns: ["prescription_id"]
            isOneToOne: false
            referencedRelation: "prescriptions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "health_records_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      healthcare_providers: {
        Row: {
          accepts_new_patients: boolean | null
          address: string | null
          bio: string | null
          city: string | null
          created_at: string
          email: string | null
          external_id: string | null
          id: string
          is_facility: boolean | null
          languages: string[] | null
          latitude: number | null
          longitude: number | null
          name: string
          network_tier: string | null
          office_hours: Json | null
          phone: string | null
          rating: number | null
          raw_data: Json | null
          source: string | null
          specialty: string | null
          state: string | null
          updated_at: string
          years_experience: number | null
          zip_code: string | null
        }
        Insert: {
          accepts_new_patients?: boolean | null
          address?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          external_id?: string | null
          id?: string
          is_facility?: boolean | null
          languages?: string[] | null
          latitude?: number | null
          longitude?: number | null
          name: string
          network_tier?: string | null
          office_hours?: Json | null
          phone?: string | null
          rating?: number | null
          raw_data?: Json | null
          source?: string | null
          specialty?: string | null
          state?: string | null
          updated_at?: string
          years_experience?: number | null
          zip_code?: string | null
        }
        Update: {
          accepts_new_patients?: boolean | null
          address?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          external_id?: string | null
          id?: string
          is_facility?: boolean | null
          languages?: string[] | null
          latitude?: number | null
          longitude?: number | null
          name?: string
          network_tier?: string | null
          office_hours?: Json | null
          phone?: string | null
          rating?: number | null
          raw_data?: Json | null
          source?: string | null
          specialty?: string | null
          state?: string | null
          updated_at?: string
          years_experience?: number | null
          zip_code?: string | null
        }
        Relationships: []
      }
      identity_resolution_trace: {
        Row: {
          candidate_patient_id: string | null
          created_at: string
          decision: string
          features: Json
          id: string
          method: string
          score: number
          trace_id: string
        }
        Insert: {
          candidate_patient_id?: string | null
          created_at?: string
          decision: string
          features: Json
          id?: string
          method: string
          score: number
          trace_id: string
        }
        Update: {
          candidate_patient_id?: string | null
          created_at?: string
          decision?: string
          features?: Json
          id?: string
          method?: string
          score?: number
          trace_id?: string
        }
        Relationships: []
      }
      impersonation_sessions: {
        Row: {
          actions_taken: Json | null
          admin_id: string
          created_at: string
          ended_at: string | null
          id: string
          reason: string
          started_at: string
          target_user_id: string
        }
        Insert: {
          actions_taken?: Json | null
          admin_id: string
          created_at?: string
          ended_at?: string | null
          id?: string
          reason: string
          started_at?: string
          target_user_id: string
        }
        Update: {
          actions_taken?: Json | null
          admin_id?: string
          created_at?: string
          ended_at?: string | null
          id?: string
          reason?: string
          started_at?: string
          target_user_id?: string
        }
        Relationships: []
      }
      ingest_queue: {
        Row: {
          attempts: number
          created_at: string
          enqueued_at: string
          id: string
          last_error: string | null
          object_path: string
          payload_meta: Json | null
          processed_at: string | null
          source_system: string
          status: Database["public"]["Enums"]["ingest_status"]
        }
        Insert: {
          attempts?: number
          created_at?: string
          enqueued_at?: string
          id?: string
          last_error?: string | null
          object_path: string
          payload_meta?: Json | null
          processed_at?: string | null
          source_system: string
          status?: Database["public"]["Enums"]["ingest_status"]
        }
        Update: {
          attempts?: number
          created_at?: string
          enqueued_at?: string
          id?: string
          last_error?: string | null
          object_path?: string
          payload_meta?: Json | null
          processed_at?: string | null
          source_system?: string
          status?: Database["public"]["Enums"]["ingest_status"]
        }
        Relationships: []
      }
      ingest_raw: {
        Row: {
          created_at: string
          file_size_bytes: number | null
          file_type: string | null
          id: string
          metadata: Json | null
          object_path: string
          source_system: string
        }
        Insert: {
          created_at?: string
          file_size_bytes?: number | null
          file_type?: string | null
          id?: string
          metadata?: Json | null
          object_path: string
          source_system: string
        }
        Update: {
          created_at?: string
          file_size_bytes?: number | null
          file_type?: string | null
          id?: string
          metadata?: Json | null
          object_path?: string
          source_system?: string
        }
        Relationships: []
      }
      insights: {
        Row: {
          confidence: number | null
          created_at: string | null
          evidence: Json
          id: string
          kind: string
          patient_fhir_id: string | null
          trace_id: string | null
          user_id: string
        }
        Insert: {
          confidence?: number | null
          created_at?: string | null
          evidence: Json
          id?: string
          kind: string
          patient_fhir_id?: string | null
          trace_id?: string | null
          user_id: string
        }
        Update: {
          confidence?: number | null
          created_at?: string | null
          evidence?: Json
          id?: string
          kind?: string
          patient_fhir_id?: string | null
          trace_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "insights_patient_fhir_id_fkey"
            columns: ["patient_fhir_id"]
            isOneToOne: false
            referencedRelation: "fhir_patients"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_aliases: {
        Row: {
          alias: string
          created_at: string
          id: string
          insurance_id: string
        }
        Insert: {
          alias: string
          created_at?: string
          id?: string
          insurance_id: string
        }
        Update: {
          alias?: string
          created_at?: string
          id?: string
          insurance_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurance_aliases_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurances"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_analyses: {
        Row: {
          analyzed_at: string | null
          confidence: number | null
          coverage_types: string[]
          created_at: string
          document_id: string
          error_text: string | null
          id: string
          last_error: string | null
          status: Database["public"]["Enums"]["analysis_status"]
          summary_json: Json | null
          updated_at: string
        }
        Insert: {
          analyzed_at?: string | null
          confidence?: number | null
          coverage_types?: string[]
          created_at?: string
          document_id: string
          error_text?: string | null
          id?: string
          last_error?: string | null
          status?: Database["public"]["Enums"]["analysis_status"]
          summary_json?: Json | null
          updated_at?: string
        }
        Update: {
          analyzed_at?: string | null
          confidence?: number | null
          coverage_types?: string[]
          created_at?: string
          document_id?: string
          error_text?: string | null
          id?: string
          last_error?: string | null
          status?: Database["public"]["Enums"]["analysis_status"]
          summary_json?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurance_analyses_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "insurance_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_api_configs: {
        Row: {
          api_endpoint: string
          api_version: string | null
          company_name: string
          config_details: Json | null
          created_at: string
          id: string
          is_active: boolean
          last_sync_at: string | null
          rate_limit_per_minute: number | null
          sync_frequency_hours: number | null
          updated_at: string
        }
        Insert: {
          api_endpoint: string
          api_version?: string | null
          company_name: string
          config_details?: Json | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          rate_limit_per_minute?: number | null
          sync_frequency_hours?: number | null
          updated_at?: string
        }
        Update: {
          api_endpoint?: string
          api_version?: string | null
          company_name?: string
          config_details?: Json | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          rate_limit_per_minute?: number | null
          sync_frequency_hours?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      insurance_documents: {
        Row: {
          created_at: string
          filename: string
          id: string
          mime_type: string
          size_bytes: number
          storage_path: string
          updated_at: string
          uploaded_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          filename: string
          id?: string
          mime_type: string
          size_bytes: number
          storage_path: string
          updated_at?: string
          uploaded_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          filename?: string
          id?: string
          mime_type?: string
          size_bytes?: number
          storage_path?: string
          updated_at?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: []
      }
      insurance_policies: {
        Row: {
          company_id: string
          coverage_details: Json | null
          coverage_limit: number | null
          created_at: string
          deductible: number | null
          description: string | null
          id: string
          policy_name: string
          policy_type: Database["public"]["Enums"]["policy_type"]
          premium_amount: number | null
          updated_at: string
        }
        Insert: {
          company_id: string
          coverage_details?: Json | null
          coverage_limit?: number | null
          created_at?: string
          deductible?: number | null
          description?: string | null
          id?: string
          policy_name: string
          policy_type: Database["public"]["Enums"]["policy_type"]
          premium_amount?: number | null
          updated_at?: string
        }
        Update: {
          company_id?: string
          coverage_details?: Json | null
          coverage_limit?: number | null
          created_at?: string
          deductible?: number | null
          description?: string | null
          id?: string
          policy_name?: string
          policy_type?: Database["public"]["Enums"]["policy_type"]
          premium_amount?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurance_policies_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      insurances: {
        Row: {
          created_at: string
          external_id: string | null
          id: string
          name: string
          raw_data: Json | null
          source: string | null
        }
        Insert: {
          created_at?: string
          external_id?: string | null
          id?: string
          name: string
          raw_data?: Json | null
          source?: string | null
        }
        Update: {
          created_at?: string
          external_id?: string | null
          id?: string
          name?: string
          raw_data?: Json | null
          source?: string | null
        }
        Relationships: []
      }
      lab_orders: {
        Row: {
          ai_analysis: string | null
          created_at: string
          document_url: string | null
          health_record_id: string | null
          id: string
          lab_facility: string | null
          order_name: string
          provider_name: string | null
          raw_data: Json | null
          test_date: string
          updated_at: string
          user_id: string
        }
        Insert: {
          ai_analysis?: string | null
          created_at?: string
          document_url?: string | null
          health_record_id?: string | null
          id?: string
          lab_facility?: string | null
          order_name: string
          provider_name?: string | null
          raw_data?: Json | null
          test_date: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_analysis?: string | null
          created_at?: string
          document_url?: string | null
          health_record_id?: string | null
          id?: string
          lab_facility?: string | null
          order_name?: string
          provider_name?: string | null
          raw_data?: Json | null
          test_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lab_orders_health_record_id_fkey"
            columns: ["health_record_id"]
            isOneToOne: false
            referencedRelation: "health_records"
            referencedColumns: ["id"]
          },
        ]
      }
      lab_results: {
        Row: {
          created_at: string
          display_category: string | null
          id: string
          lab_order_id: string | null
          loinc_code: string | null
          marker_registry_id: string | null
          matched_via: string | null
          reference_range_max: number | null
          reference_range_min: number | null
          status: string | null
          test_date: string
          test_name: string
          test_unit: string | null
          test_value: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          display_category?: string | null
          id?: string
          lab_order_id?: string | null
          loinc_code?: string | null
          marker_registry_id?: string | null
          matched_via?: string | null
          reference_range_max?: number | null
          reference_range_min?: number | null
          status?: string | null
          test_date: string
          test_name: string
          test_unit?: string | null
          test_value?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_category?: string | null
          id?: string
          lab_order_id?: string | null
          loinc_code?: string | null
          marker_registry_id?: string | null
          matched_via?: string | null
          reference_range_max?: number | null
          reference_range_min?: number | null
          status?: string | null
          test_date?: string
          test_name?: string
          test_unit?: string | null
          test_value?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_lab_results_lab_order"
            columns: ["lab_order_id"]
            isOneToOne: false
            referencedRelation: "lab_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_lab_results_order"
            columns: ["lab_order_id"]
            isOneToOne: false
            referencedRelation: "lab_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lab_results_marker_registry_id_fkey"
            columns: ["marker_registry_id"]
            isOneToOne: false
            referencedRelation: "blood_marker_registry"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_doc_types: {
        Row: {
          confidence: number | null
          created_at: string | null
          doc_type: string
          examples_count: number | null
          id: string
          pattern_keywords: Json | null
          vertical: string
        }
        Insert: {
          confidence?: number | null
          created_at?: string | null
          doc_type: string
          examples_count?: number | null
          id?: string
          pattern_keywords?: Json | null
          vertical: string
        }
        Update: {
          confidence?: number | null
          created_at?: string | null
          doc_type?: string
          examples_count?: number | null
          id?: string
          pattern_keywords?: Json | null
          vertical?: string
        }
        Relationships: []
      }
      learning_feedback: {
        Row: {
          corrected_vertical: string
          created_at: string | null
          feedback_type: string | null
          health_record_id: string | null
          id: string
          previous_vertical: string
          user_id: string | null
        }
        Insert: {
          corrected_vertical: string
          created_at?: string | null
          feedback_type?: string | null
          health_record_id?: string | null
          id?: string
          previous_vertical: string
          user_id?: string | null
        }
        Update: {
          corrected_vertical?: string
          created_at?: string | null
          feedback_type?: string | null
          health_record_id?: string | null
          id?: string
          previous_vertical?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "learning_feedback_health_record_id_fkey"
            columns: ["health_record_id"]
            isOneToOne: false
            referencedRelation: "health_records"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_keywords: {
        Row: {
          approved: boolean | null
          confidence: number | null
          created_at: string | null
          frequency: number | null
          id: string
          keyword: string
          last_seen_at: string | null
          status: string | null
          vertical: string
        }
        Insert: {
          approved?: boolean | null
          confidence?: number | null
          created_at?: string | null
          frequency?: number | null
          id?: string
          keyword: string
          last_seen_at?: string | null
          status?: string | null
          vertical: string
        }
        Update: {
          approved?: boolean | null
          confidence?: number | null
          created_at?: string | null
          frequency?: number | null
          id?: string
          keyword?: string
          last_seen_at?: string | null
          status?: string | null
          vertical?: string
        }
        Relationships: []
      }
      learning_updates: {
        Row: {
          details: Json | null
          doc_types_discovered: number | null
          events_processed: number | null
          id: string
          keywords_added: number | null
          keywords_updated: number | null
          run_at: string | null
          status: string | null
        }
        Insert: {
          details?: Json | null
          doc_types_discovered?: number | null
          events_processed?: number | null
          id?: string
          keywords_added?: number | null
          keywords_updated?: number | null
          run_at?: string | null
          status?: string | null
        }
        Update: {
          details?: Json | null
          doc_types_discovered?: number | null
          events_processed?: number | null
          id?: string
          keywords_added?: number | null
          keywords_updated?: number | null
          run_at?: string | null
          status?: string | null
        }
        Relationships: []
      }
      marker_risk_combinations: {
        Row: {
          clinical_significance: string | null
          combination_name: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          marker_conditions: Json
          metadata: Json | null
          recommendations: Json | null
          severity: string
          updated_at: string
          valid_from: string | null
          valid_to: string | null
        }
        Insert: {
          clinical_significance?: string | null
          combination_name: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          marker_conditions?: Json
          metadata?: Json | null
          recommendations?: Json | null
          severity: string
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Update: {
          clinical_significance?: string | null
          combination_name?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          marker_conditions?: Json
          metadata?: Json | null
          recommendations?: Json | null
          severity?: string
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Relationships: []
      }
      marketing_campaigns: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          campaign_name: string
          campaign_type: string
          clicks: number | null
          conversions: number | null
          created_at: string
          end_date: string | null
          geo_radius_miles: number | null
          id: string
          impressions: number | null
          metadata: Json | null
          offer_details: Json
          provider_id: string
          spending_cap_cents: number | null
          spent_cents: number | null
          start_date: string | null
          status: string | null
          target_audience: Json | null
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          campaign_name: string
          campaign_type: string
          clicks?: number | null
          conversions?: number | null
          created_at?: string
          end_date?: string | null
          geo_radius_miles?: number | null
          id?: string
          impressions?: number | null
          metadata?: Json | null
          offer_details: Json
          provider_id: string
          spending_cap_cents?: number | null
          spent_cents?: number | null
          start_date?: string | null
          status?: string | null
          target_audience?: Json | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          campaign_name?: string
          campaign_type?: string
          clicks?: number | null
          conversions?: number | null
          created_at?: string
          end_date?: string | null
          geo_radius_miles?: number | null
          id?: string
          impressions?: number | null
          metadata?: Json | null
          offer_details?: Json
          provider_id?: string
          spending_cap_cents?: number | null
          spent_cents?: number | null
          start_date?: string | null
          status?: string | null
          target_audience?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_campaigns_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "business_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      medication_events: {
        Row: {
          event_type: Database["public"]["Enums"]["medication_event_type"]
          id: string
          meta: Json | null
          occurred_at: string
          prescription_id: string
        }
        Insert: {
          event_type: Database["public"]["Enums"]["medication_event_type"]
          id?: string
          meta?: Json | null
          occurred_at?: string
          prescription_id: string
        }
        Update: {
          event_type?: Database["public"]["Enums"]["medication_event_type"]
          id?: string
          meta?: Json | null
          occurred_at?: string
          prescription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "medication_events_prescription_id_fkey"
            columns: ["prescription_id"]
            isOneToOne: false
            referencedRelation: "prescriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      medications: {
        Row: {
          brand_names: string[] | null
          created_at: string | null
          drug_class: string | null
          drug_name: string
          generic_name: string | null
          id: string
          ndc_codes: string[] | null
        }
        Insert: {
          brand_names?: string[] | null
          created_at?: string | null
          drug_class?: string | null
          drug_name: string
          generic_name?: string | null
          id?: string
          ndc_codes?: string[] | null
        }
        Update: {
          brand_names?: string[] | null
          created_at?: string | null
          drug_class?: string | null
          drug_name?: string
          generic_name?: string | null
          id?: string
          ndc_codes?: string[] | null
        }
        Relationships: []
      }
      message_outbox: {
        Row: {
          created_at: string
          id: string
          last_error: string | null
          message_id: string
          next_retry_at: string | null
          retry_count: number
          status: Database["public"]["Enums"]["message_status"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          last_error?: string | null
          message_id: string
          next_retry_at?: string | null
          retry_count?: number
          status?: Database["public"]["Enums"]["message_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          last_error?: string | null
          message_id?: string
          next_retry_at?: string | null
          retry_count?: number
          status?: Database["public"]["Enums"]["message_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_outbox_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          body: string
          created_at: string
          delivered_at: string | null
          error_code: string | null
          failed_at: string | null
          id: string
          metadata: Json | null
          sender_id: string | null
          sender_role: string
          source_channel: string
          subject: string | null
          thread_id: string | null
          to_party: string | null
        }
        Insert: {
          body: string
          created_at?: string
          delivered_at?: string | null
          error_code?: string | null
          failed_at?: string | null
          id?: string
          metadata?: Json | null
          sender_id?: string | null
          sender_role: string
          source_channel: string
          subject?: string | null
          thread_id?: string | null
          to_party?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          delivered_at?: string | null
          error_code?: string | null
          failed_at?: string | null
          id?: string
          metadata?: Json | null
          sender_id?: string | null
          sender_role?: string
          source_channel?: string
          subject?: string | null
          thread_id?: string | null
          to_party?: string | null
        }
        Relationships: []
      }
      metrics_timeseries: {
        Row: {
          created_at: string | null
          labels: Json | null
          name: string
          ts: string
          value: number
        }
        Insert: {
          created_at?: string | null
          labels?: Json | null
          name: string
          ts?: string
          value: number
        }
        Update: {
          created_at?: string | null
          labels?: Json | null
          name?: string
          ts?: string
          value?: number
        }
        Relationships: []
      }
      offices: {
        Row: {
          account_id: string | null
          city: string
          city_lower: string | null
          created_at: string
          deactivated_at: string | null
          email: string | null
          geo: unknown
          id: string
          is_active: boolean
          latitude: number | null
          longitude: number | null
          office_name: string
          phone: string | null
          postal_code: string
          state: string
          street_address: string
          updated_at: string
          website: string | null
        }
        Insert: {
          account_id?: string | null
          city: string
          city_lower?: string | null
          created_at?: string
          deactivated_at?: string | null
          email?: string | null
          geo?: unknown
          id?: string
          is_active?: boolean
          latitude?: number | null
          longitude?: number | null
          office_name: string
          phone?: string | null
          postal_code: string
          state: string
          street_address: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          account_id?: string | null
          city?: string
          city_lower?: string | null
          created_at?: string
          deactivated_at?: string | null
          email?: string | null
          geo?: unknown
          id?: string
          is_active?: boolean
          latitude?: number | null
          longitude?: number | null
          office_name?: string
          phone?: string | null
          postal_code?: string
          state?: string
          street_address?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "offices_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_insights: {
        Row: {
          acknowledged: boolean | null
          acknowledged_at: string | null
          actionable_steps: Json | null
          category: string
          confidence_score: number | null
          created_at: string
          description: string
          expires_at: string | null
          generated_at: string
          id: string
          insight_type: string
          metadata: Json | null
          related_markers: Json | null
          severity: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          actionable_steps?: Json | null
          category: string
          confidence_score?: number | null
          created_at?: string
          description: string
          expires_at?: string | null
          generated_at?: string
          id?: string
          insight_type: string
          metadata?: Json | null
          related_markers?: Json | null
          severity: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          actionable_steps?: Json | null
          category?: string
          confidence_score?: number | null
          created_at?: string
          description?: string
          expires_at?: string | null
          generated_at?: string
          id?: string
          insight_type?: string
          metadata?: Json | null
          related_markers?: Json | null
          severity?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      patient_provider_links: {
        Row: {
          id: string
          is_active: boolean | null
          last_health_sync: string | null
          linked_at: string | null
          patient_id: string
          provider_id: string
          provider_type: string
        }
        Insert: {
          id?: string
          is_active?: boolean | null
          last_health_sync?: string | null
          linked_at?: string | null
          patient_id: string
          provider_id: string
          provider_type: string
        }
        Update: {
          id?: string
          is_active?: boolean | null
          last_health_sync?: string | null
          linked_at?: string | null
          patient_id?: string
          provider_id?: string
          provider_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "patient_provider_links_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "business_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_vitals: {
        Row: {
          created_at: string | null
          id: string
          is_new: boolean | null
          metadata: Json | null
          recorded_at: string
          source: string | null
          source_detail: string | null
          unit: string
          updated_at: string | null
          user_id: string
          value: number
          vital_type: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_new?: boolean | null
          metadata?: Json | null
          recorded_at?: string
          source?: string | null
          source_detail?: string | null
          unit: string
          updated_at?: string | null
          user_id: string
          value: number
          vital_type: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_new?: boolean | null
          metadata?: Json | null
          recorded_at?: string
          source?: string | null
          source_detail?: string | null
          unit?: string
          updated_at?: string | null
          user_id?: string
          value?: number
          vital_type?: string
        }
        Relationships: []
      }
      pharmacies: {
        Row: {
          address: string | null
          address2: string | null
          city: string
          created_at: string | null
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          npi: string | null
          organization_name: string | null
          state: string
          telephone: string | null
          updated_at: string | null
          website: string | null
          zip: string | null
        }
        Insert: {
          address?: string | null
          address2?: string | null
          city: string
          created_at?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          npi?: string | null
          organization_name?: string | null
          state: string
          telephone?: string | null
          updated_at?: string | null
          website?: string | null
          zip?: string | null
        }
        Update: {
          address?: string | null
          address2?: string | null
          city?: string
          created_at?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          npi?: string | null
          organization_name?: string | null
          state?: string
          telephone?: string | null
          updated_at?: string | null
          website?: string | null
          zip?: string | null
        }
        Relationships: []
      }
      pharmacy_prices: {
        Row: {
          cash_price: number | null
          discount_price: number | null
          dosage: string | null
          drug_name: string
          fetched_at: string
          id: string
          ndc: string | null
          pharmacy_id: string | null
          quantity: number | null
          source: string | null
          ttl_minutes: number | null
        }
        Insert: {
          cash_price?: number | null
          discount_price?: number | null
          dosage?: string | null
          drug_name: string
          fetched_at?: string
          id?: string
          ndc?: string | null
          pharmacy_id?: string | null
          quantity?: number | null
          source?: string | null
          ttl_minutes?: number | null
        }
        Update: {
          cash_price?: number | null
          discount_price?: number | null
          dosage?: string | null
          drug_name?: string
          fetched_at?: string
          id?: string
          ndc?: string | null
          pharmacy_id?: string | null
          quantity?: number | null
          source?: string | null
          ttl_minutes?: number | null
        }
        Relationships: []
      }
      phi_access_audit: {
        Row: {
          action: string | null
          actor_id: string | null
          actor_role: string | null
          consent_verified: boolean | null
          id: string
          ip_address: unknown
          resource_id: string | null
          resource_type: string | null
          subject_id: string | null
          timestamp: string | null
          user_agent: string | null
        }
        Insert: {
          action?: string | null
          actor_id?: string | null
          actor_role?: string | null
          consent_verified?: boolean | null
          id?: string
          ip_address?: unknown
          resource_id?: string | null
          resource_type?: string | null
          subject_id?: string | null
          timestamp?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string | null
          actor_id?: string | null
          actor_role?: string | null
          consent_verified?: boolean | null
          id?: string
          ip_address?: unknown
          resource_id?: string | null
          resource_type?: string | null
          subject_id?: string | null
          timestamp?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      plaid_accounts: {
        Row: {
          access_token: string
          account_ids: string[]
          account_metadata: Json | null
          created_at: string
          id: string
          institution_id: string | null
          institution_name: string | null
          item_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          access_token: string
          account_ids?: string[]
          account_metadata?: Json | null
          created_at?: string
          id?: string
          institution_id?: string | null
          institution_name?: string | null
          item_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          account_ids?: string[]
          account_metadata?: Json | null
          created_at?: string
          id?: string
          institution_id?: string | null
          institution_name?: string | null
          item_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      policy_analysis: {
        Row: {
          analysis_error: string | null
          analysis_status: string
          coverage_type: string
          created_at: string
          document_id: string
          id: string
          raw_content: string | null
          structured_data: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          analysis_error?: string | null
          analysis_status?: string
          coverage_type: string
          created_at?: string
          document_id: string
          id?: string
          raw_content?: string | null
          structured_data?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis_error?: string | null
          analysis_status?: string
          coverage_type?: string
          created_at?: string
          document_id?: string
          id?: string
          raw_content?: string | null
          structured_data?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "policy_analysis_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "policy_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      policy_documents: {
        Row: {
          coverage_type: string
          created_at: string
          document_id: string | null
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id: string
          is_primary: boolean | null
          updated_at: string
          user_id: string
        }
        Insert: {
          coverage_type?: string
          created_at?: string
          document_id?: string | null
          file_name: string
          file_size: number
          file_type: string
          file_url: string
          id?: string
          is_primary?: boolean | null
          updated_at?: string
          user_id: string
        }
        Update: {
          coverage_type?: string
          created_at?: string
          document_id?: string | null
          file_name?: string
          file_size?: number
          file_type?: string
          file_url?: string
          id?: string
          is_primary?: boolean | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      policy_recommendations: {
        Row: {
          cost_projection: Json | null
          coverage_analysis: Json | null
          created_at: string
          family_profile_snapshot: Json | null
          health_preferences_snapshot: Json | null
          id: string
          recommendation_reasons: string
          recommendation_score: number
          recommendation_status: string | null
          recommended_policy_ids: string[] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          cost_projection?: Json | null
          coverage_analysis?: Json | null
          created_at?: string
          family_profile_snapshot?: Json | null
          health_preferences_snapshot?: Json | null
          id?: string
          recommendation_reasons: string
          recommendation_score: number
          recommendation_status?: string | null
          recommended_policy_ids?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cost_projection?: Json | null
          coverage_analysis?: Json | null
          created_at?: string
          family_profile_snapshot?: Json | null
          health_preferences_snapshot?: Json | null
          id?: string
          recommendation_reasons?: string
          recommendation_score?: number
          recommendation_status?: string | null
          recommended_policy_ids?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      policy_sections: {
        Row: {
          chunk_index: number | null
          content: string
          created_at: string | null
          embedding: string | null
          id: string
          metadata: Json | null
          policy_id: string | null
          section_ref: string
          title: string | null
        }
        Insert: {
          chunk_index?: number | null
          content: string
          created_at?: string | null
          embedding?: string | null
          id?: string
          metadata?: Json | null
          policy_id?: string | null
          section_ref: string
          title?: string | null
        }
        Update: {
          chunk_index?: number | null
          content?: string
          created_at?: string | null
          embedding?: string | null
          id?: string
          metadata?: Json | null
          policy_id?: string | null
          section_ref?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "policy_sections_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "policy_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_benchmarks: {
        Row: {
          avg_patient_wait_time: number | null
          claims_acceptance_rate: number | null
          collected_at: string | null
          created_at: string | null
          id: string
          no_show_percentage: number | null
          practice_id: string
          preventive_screening_rate: number | null
          recall_rate: number | null
          reimbursement_time_days: number | null
          schedule_utilization: number | null
          updated_at: string | null
        }
        Insert: {
          avg_patient_wait_time?: number | null
          claims_acceptance_rate?: number | null
          collected_at?: string | null
          created_at?: string | null
          id?: string
          no_show_percentage?: number | null
          practice_id: string
          preventive_screening_rate?: number | null
          recall_rate?: number | null
          reimbursement_time_days?: number | null
          schedule_utilization?: number | null
          updated_at?: string | null
        }
        Update: {
          avg_patient_wait_time?: number | null
          claims_acceptance_rate?: number | null
          collected_at?: string | null
          created_at?: string | null
          id?: string
          no_show_percentage?: number | null
          practice_id?: string
          preventive_screening_rate?: number | null
          recall_rate?: number | null
          reimbursement_time_days?: number | null
          schedule_utilization?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_benchmarks_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practice_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_dental_config: {
        Row: {
          created_at: string | null
          id: string
          insurance_carriers: string[] | null
          lab_partners: string[] | null
          operatories_count: number | null
          plan_types: string[] | null
          pms_ehr_system: string | null
          practice_id: string
          subtype: Database["public"]["Enums"]["dental_subtype"] | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          insurance_carriers?: string[] | null
          lab_partners?: string[] | null
          operatories_count?: number | null
          plan_types?: string[] | null
          pms_ehr_system?: string | null
          practice_id: string
          subtype?: Database["public"]["Enums"]["dental_subtype"] | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          insurance_carriers?: string[] | null
          lab_partners?: string[] | null
          operatories_count?: number | null
          plan_types?: string[] | null
          pms_ehr_system?: string | null
          practice_id?: string
          subtype?: Database["public"]["Enums"]["dental_subtype"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_dental_config_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practice_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_insurance_config: {
        Row: {
          carriers_accepted: string[] | null
          created_at: string | null
          eligibility_method: string | null
          id: string
          plan_types: string[] | null
          practice_id: string
          updated_at: string | null
        }
        Insert: {
          carriers_accepted?: string[] | null
          created_at?: string | null
          eligibility_method?: string | null
          id?: string
          plan_types?: string[] | null
          practice_id: string
          updated_at?: string | null
        }
        Update: {
          carriers_accepted?: string[] | null
          created_at?: string | null
          eligibility_method?: string | null
          id?: string
          plan_types?: string[] | null
          practice_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_insurance_config_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practice_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_integrations: {
        Row: {
          connection_method: string | null
          connection_status:
            | Database["public"]["Enums"]["connection_status"]
            | null
          created_at: string | null
          credentials_stored: boolean | null
          id: string
          integration_type: string
          last_sync_at: string | null
          metadata: Json | null
          practice_id: string
          system_name: string
          updated_at: string | null
        }
        Insert: {
          connection_method?: string | null
          connection_status?:
            | Database["public"]["Enums"]["connection_status"]
            | null
          created_at?: string | null
          credentials_stored?: boolean | null
          id?: string
          integration_type: string
          last_sync_at?: string | null
          metadata?: Json | null
          practice_id: string
          system_name: string
          updated_at?: string | null
        }
        Update: {
          connection_method?: string | null
          connection_status?:
            | Database["public"]["Enums"]["connection_status"]
            | null
          created_at?: string | null
          credentials_stored?: boolean | null
          id?: string
          integration_type?: string
          last_sync_at?: string | null
          metadata?: Json | null
          practice_id?: string
          system_name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_integrations_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practice_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_medical_config: {
        Row: {
          created_at: string | null
          ehr_emr_system: string | null
          has_onprem_lab: boolean | null
          has_radiology_imaging: boolean | null
          has_telehealth: boolean | null
          id: string
          insurance_types: string[] | null
          pms_system: string | null
          practice_id: string
          specialty: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          ehr_emr_system?: string | null
          has_onprem_lab?: boolean | null
          has_radiology_imaging?: boolean | null
          has_telehealth?: boolean | null
          id?: string
          insurance_types?: string[] | null
          pms_system?: string | null
          practice_id: string
          specialty?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          ehr_emr_system?: string | null
          has_onprem_lab?: boolean | null
          has_radiology_imaging?: boolean | null
          has_telehealth?: boolean | null
          id?: string
          insurance_types?: string[] | null
          pms_system?: string | null
          practice_id?: string
          specialty?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_medical_config_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practice_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_profiles: {
        Row: {
          account_id: string | null
          address: string | null
          city: string | null
          created_at: string | null
          dba_name: string | null
          ein: string
          id: string
          legal_business_name: string
          onboarding_completed_at: string | null
          onboarding_step: number | null
          phone: string | null
          practice_type: Database["public"]["Enums"]["practice_type"]
          primary_admin_email: string
          provider_count: number | null
          state: string | null
          technical_contact_email: string | null
          updated_at: string | null
          website: string | null
          zip_code: string | null
        }
        Insert: {
          account_id?: string | null
          address?: string | null
          city?: string | null
          created_at?: string | null
          dba_name?: string | null
          ein: string
          id?: string
          legal_business_name: string
          onboarding_completed_at?: string | null
          onboarding_step?: number | null
          phone?: string | null
          practice_type: Database["public"]["Enums"]["practice_type"]
          primary_admin_email: string
          provider_count?: number | null
          state?: string | null
          technical_contact_email?: string | null
          updated_at?: string | null
          website?: string | null
          zip_code?: string | null
        }
        Update: {
          account_id?: string | null
          address?: string | null
          city?: string | null
          created_at?: string | null
          dba_name?: string | null
          ein?: string
          id?: string
          legal_business_name?: string
          onboarding_completed_at?: string | null
          onboarding_step?: number | null
          phone?: string | null
          practice_type?: Database["public"]["Enums"]["practice_type"]
          primary_admin_email?: string
          provider_count?: number | null
          state?: string | null
          technical_contact_email?: string | null
          updated_at?: string | null
          website?: string | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_profiles_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_specialty_config: {
        Row: {
          created_at: string | null
          diagnostic_equipment: string[] | null
          id: string
          imaging_formats: string[] | null
          practice_id: string
          referral_in_volume: string | null
          referral_out_volume: string | null
          specialty_type: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          diagnostic_equipment?: string[] | null
          id?: string
          imaging_formats?: string[] | null
          practice_id: string
          referral_in_volume?: string | null
          referral_out_volume?: string | null
          specialty_type?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          diagnostic_equipment?: string[] | null
          id?: string
          imaging_formats?: string[] | null
          practice_id?: string
          referral_in_volume?: string | null
          referral_out_volume?: string | null
          specialty_type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_specialty_config_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practice_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_team_members: {
        Row: {
          accepted_at: string | null
          created_at: string | null
          email: string
          id: string
          invite_status: Database["public"]["Enums"]["invite_status"] | null
          invited_at: string | null
          invited_by: string
          practice_id: string
          role: Database["public"]["Enums"]["practice_role"]
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string | null
          email: string
          id?: string
          invite_status?: Database["public"]["Enums"]["invite_status"] | null
          invited_at?: string | null
          invited_by: string
          practice_id: string
          role: Database["public"]["Enums"]["practice_role"]
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          created_at?: string | null
          email?: string
          id?: string
          invite_status?: Database["public"]["Enums"]["invite_status"] | null
          invited_at?: string | null
          invited_by?: string
          practice_id?: string
          role?: Database["public"]["Enums"]["practice_role"]
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_team_members_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practice_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_vision_config: {
        Row: {
          created_at: string | null
          id: string
          lab_lens_partners: string[] | null
          pms_ehr_system: string | null
          practice_id: string
          practice_subtype: string | null
          stores_oct_retinal_imaging: boolean | null
          updated_at: string | null
          vision_plans: string[] | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          lab_lens_partners?: string[] | null
          pms_ehr_system?: string | null
          practice_id: string
          practice_subtype?: string | null
          stores_oct_retinal_imaging?: boolean | null
          updated_at?: string | null
          vision_plans?: string[] | null
        }
        Update: {
          created_at?: string | null
          id?: string
          lab_lens_partners?: string[] | null
          pms_ehr_system?: string | null
          practice_id?: string
          practice_subtype?: string | null
          stores_oct_retinal_imaging?: boolean | null
          updated_at?: string | null
          vision_plans?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_vision_config_practice_id_fkey"
            columns: ["practice_id"]
            isOneToOne: false
            referencedRelation: "practice_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      predictions: {
        Row: {
          confidence: number | null
          created_at: string | null
          features: Json
          id: string
          kind: string
          model_version: string
          patient_fhir_id: string | null
          risk_band: string | null
          score: number
          trace_id: string | null
          user_id: string
        }
        Insert: {
          confidence?: number | null
          created_at?: string | null
          features?: Json
          id?: string
          kind: string
          model_version: string
          patient_fhir_id?: string | null
          risk_band?: string | null
          score: number
          trace_id?: string | null
          user_id: string
        }
        Update: {
          confidence?: number | null
          created_at?: string | null
          features?: Json
          id?: string
          kind?: string
          model_version?: string
          patient_fhir_id?: string | null
          risk_band?: string | null
          score?: number
          trace_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "predictions_patient_fhir_id_fkey"
            columns: ["patient_fhir_id"]
            isOneToOne: false
            referencedRelation: "fhir_patients"
            referencedColumns: ["id"]
          },
        ]
      }
      prescription_insights: {
        Row: {
          biomarker_snapshot: Json | null
          connected_biomarkers: Json | null
          generated_at: string
          id: string
          last_updated_at: string
          medication_class: string | null
          medication_purpose: string
          model_version: string | null
          personalized_rationale: string | null
          plain_language_explanation: string
          prescription_id: string
          side_effects: string[] | null
          user_id: string
        }
        Insert: {
          biomarker_snapshot?: Json | null
          connected_biomarkers?: Json | null
          generated_at?: string
          id?: string
          last_updated_at?: string
          medication_class?: string | null
          medication_purpose: string
          model_version?: string | null
          personalized_rationale?: string | null
          plain_language_explanation: string
          prescription_id: string
          side_effects?: string[] | null
          user_id: string
        }
        Update: {
          biomarker_snapshot?: Json | null
          connected_biomarkers?: Json | null
          generated_at?: string
          id?: string
          last_updated_at?: string
          medication_class?: string | null
          medication_purpose?: string
          model_version?: string | null
          personalized_rationale?: string | null
          plain_language_explanation?: string
          prescription_id?: string
          side_effects?: string[] | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prescription_insights_prescription_id_fkey"
            columns: ["prescription_id"]
            isOneToOne: true
            referencedRelation: "prescriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      prescription_price_comparisons: {
        Row: {
          cached_at: string
          created_at: string
          dosage: string | null
          drug_name: string
          expires_at: string
          goodrx_results: Json | null
          id: string
          pharmacy_results: Json | null
          prescription_id: string
          quantity: number | null
        }
        Insert: {
          cached_at?: string
          created_at?: string
          dosage?: string | null
          drug_name: string
          expires_at?: string
          goodrx_results?: Json | null
          id?: string
          pharmacy_results?: Json | null
          prescription_id: string
          quantity?: number | null
        }
        Update: {
          cached_at?: string
          created_at?: string
          dosage?: string | null
          drug_name?: string
          expires_at?: string
          goodrx_results?: Json | null
          id?: string
          pharmacy_results?: Json | null
          prescription_id?: string
          quantity?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "prescription_price_comparisons_prescription_id_fkey"
            columns: ["prescription_id"]
            isOneToOne: false
            referencedRelation: "prescriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      prescriptions: {
        Row: {
          added_by_provider_id: string | null
          added_by_provider_name: string | null
          created_at: string
          directions: string | null
          dosage: string | null
          drug_name: string
          id: string
          is_provider_added: boolean | null
          last_filled_at: string | null
          ndc: string | null
          next_refill_due_at: string | null
          notes: string | null
          pharmacy_id: string | null
          prescribing_provider: string | null
          provider_notes: string | null
          quantity: number | null
          refills_remaining: number | null
          status: Database["public"]["Enums"]["prescription_status"]
          updated_at: string
          user_id: string
        }
        Insert: {
          added_by_provider_id?: string | null
          added_by_provider_name?: string | null
          created_at?: string
          directions?: string | null
          dosage?: string | null
          drug_name: string
          id?: string
          is_provider_added?: boolean | null
          last_filled_at?: string | null
          ndc?: string | null
          next_refill_due_at?: string | null
          notes?: string | null
          pharmacy_id?: string | null
          prescribing_provider?: string | null
          provider_notes?: string | null
          quantity?: number | null
          refills_remaining?: number | null
          status?: Database["public"]["Enums"]["prescription_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          added_by_provider_id?: string | null
          added_by_provider_name?: string | null
          created_at?: string
          directions?: string | null
          dosage?: string | null
          drug_name?: string
          id?: string
          is_provider_added?: boolean | null
          last_filled_at?: string | null
          ndc?: string | null
          next_refill_due_at?: string | null
          notes?: string | null
          pharmacy_id?: string | null
          prescribing_provider?: string | null
          provider_notes?: string | null
          quantity?: number | null
          refills_remaining?: number | null
          status?: Database["public"]["Enums"]["prescription_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address: string | null
          city: string | null
          company_id: string | null
          created_at: string
          date_of_birth: string | null
          email: string
          first_name: string | null
          id: string
          innovaccer_patient_id: string | null
          last_name: string | null
          latitude: number | null
          longitude: number | null
          phone: string | null
          portal_access: string[] | null
          preferred_pharmacy_id: string | null
          role: Database["public"]["Enums"]["user_role"]
          search_vector: unknown
          state: string | null
          updated_at: string
          user_id: string
          user_type: Database["public"]["Enums"]["user_type"] | null
          zip_code: string | null
        }
        Insert: {
          address?: string | null
          city?: string | null
          company_id?: string | null
          created_at?: string
          date_of_birth?: string | null
          email: string
          first_name?: string | null
          id?: string
          innovaccer_patient_id?: string | null
          last_name?: string | null
          latitude?: number | null
          longitude?: number | null
          phone?: string | null
          portal_access?: string[] | null
          preferred_pharmacy_id?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          search_vector?: unknown
          state?: string | null
          updated_at?: string
          user_id: string
          user_type?: Database["public"]["Enums"]["user_type"] | null
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          company_id?: string | null
          created_at?: string
          date_of_birth?: string | null
          email?: string
          first_name?: string | null
          id?: string
          innovaccer_patient_id?: string | null
          last_name?: string | null
          latitude?: number | null
          longitude?: number | null
          phone?: string | null
          portal_access?: string[] | null
          preferred_pharmacy_id?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          search_vector?: unknown
          state?: string | null
          updated_at?: string
          user_id?: string
          user_type?: Database["public"]["Enums"]["user_type"] | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_profiles_company"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_preferred_pharmacy_id_fkey"
            columns: ["preferred_pharmacy_id"]
            isOneToOne: false
            referencedRelation: "pharmacies"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_insights: {
        Row: {
          created_at: string
          id: string
          insight_date: string
          insights_data: Json | null
          local_users_count: number | null
          matching_insurance_count: number | null
          no_primary_provider_count: number | null
          provider_id: string | null
          total_opportunities: number | null
          unused_benefits_count: number | null
        }
        Insert: {
          created_at?: string
          id?: string
          insight_date?: string
          insights_data?: Json | null
          local_users_count?: number | null
          matching_insurance_count?: number | null
          no_primary_provider_count?: number | null
          provider_id?: string | null
          total_opportunities?: number | null
          unused_benefits_count?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          insight_date?: string
          insights_data?: Json | null
          local_users_count?: number | null
          matching_insurance_count?: number | null
          no_primary_provider_count?: number | null
          provider_id?: string | null
          total_opportunities?: number | null
          unused_benefits_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "provider_insights_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "business_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_insurance_networks: {
        Row: {
          copay_amount: number | null
          created_at: string
          id: string
          network_tier: string
          policy_id: string
          provider_id: string
        }
        Insert: {
          copay_amount?: number | null
          created_at?: string
          id?: string
          network_tier: string
          policy_id: string
          provider_id: string
        }
        Update: {
          copay_amount?: number | null
          created_at?: string
          id?: string
          network_tier?: string
          policy_id?: string
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_insurance_networks_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "insurance_policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_insurance_networks_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "healthcare_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_insurances: {
        Row: {
          created_at: string
          insurance_id: string
          provider_id: string
        }
        Insert: {
          created_at?: string
          insurance_id: string
          provider_id: string
        }
        Update: {
          created_at?: string
          insurance_id?: string
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_provider_insurances_insurance_id"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_provider_insurances_provider_id"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_provider_insurances_provider_id"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "v_providers_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_insurances_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurances"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_insurances_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_insurances_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "v_providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_messages: {
        Row: {
          created_at: string
          id: string
          message_content: string
          provider_id: string
          sender_type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message_content: string
          provider_id: string
          sender_type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message_content?: string
          provider_id?: string
          sender_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      provider_patient_access: {
        Row: {
          access_granted_at: string
          access_revoked_at: string | null
          created_at: string
          id: string
          is_active: boolean
          patient_id: string
          provider_id: string
        }
        Insert: {
          access_granted_at?: string
          access_revoked_at?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          patient_id: string
          provider_id: string
        }
        Update: {
          access_granted_at?: string
          access_revoked_at?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          patient_id?: string
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_patient_access_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "provider_patient_access_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      provider_payments: {
        Row: {
          amount: number
          created_at: string
          credits_purchased: number | null
          currency: string | null
          id: string
          payment_status: string | null
          payment_type: string
          provider_id: string | null
          stripe_payment_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          credits_purchased?: number | null
          currency?: string | null
          id?: string
          payment_status?: string | null
          payment_type: string
          provider_id?: string | null
          stripe_payment_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          credits_purchased?: number | null
          currency?: string | null
          id?: string
          payment_status?: string | null
          payment_type?: string
          provider_id?: string | null
          stripe_payment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "provider_payments_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "business_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      providers: {
        Row: {
          accepts_new_patients: boolean
          created_at: string
          deactivated_at: string | null
          first_name: string
          id: string
          is_active: boolean
          languages: string[]
          last_name: string
          office_id: string | null
          provider_type: string
          rating: number | null
          specialties: string[]
          updated_at: string
        }
        Insert: {
          accepts_new_patients?: boolean
          created_at?: string
          deactivated_at?: string | null
          first_name: string
          id?: string
          is_active?: boolean
          languages?: string[]
          last_name: string
          office_id?: string | null
          provider_type: string
          rating?: number | null
          specialties?: string[]
          updated_at?: string
        }
        Update: {
          accepts_new_patients?: boolean
          created_at?: string
          deactivated_at?: string | null
          first_name?: string
          id?: string
          is_active?: boolean
          languages?: string[]
          last_name?: string
          office_id?: string | null
          provider_type?: string
          rating?: number | null
          specialties?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_providers_office_id"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "offices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_providers_office_id"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "v_offices_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "providers_office_id_fkey"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "offices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "providers_office_id_fkey"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "v_offices_public"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limit_state: {
        Row: {
          created_at: string | null
          id: string
          identifier: string
          last_request_at: string | null
          limit_type: string
          request_count: number | null
          window_end: string
          window_start: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          identifier: string
          last_request_at?: string | null
          limit_type: string
          request_count?: number | null
          window_end: string
          window_start: string
        }
        Update: {
          created_at?: string | null
          id?: string
          identifier?: string
          last_request_at?: string | null
          limit_type?: string
          request_count?: number | null
          window_end?: string
          window_start?: string
        }
        Relationships: []
      }
      recommendations: {
        Row: {
          accepted_at: string | null
          action: Json
          created_at: string | null
          decline_reason: string | null
          declined_at: string | null
          expires_at: string | null
          id: string
          insight_id: string | null
          patient_fhir_id: string | null
          prediction_id: string | null
          priority: string | null
          status: string | null
          trace_id: string | null
          type: string
          user_id: string
        }
        Insert: {
          accepted_at?: string | null
          action: Json
          created_at?: string | null
          decline_reason?: string | null
          declined_at?: string | null
          expires_at?: string | null
          id?: string
          insight_id?: string | null
          patient_fhir_id?: string | null
          prediction_id?: string | null
          priority?: string | null
          status?: string | null
          trace_id?: string | null
          type: string
          user_id: string
        }
        Update: {
          accepted_at?: string | null
          action?: Json
          created_at?: string | null
          decline_reason?: string | null
          declined_at?: string | null
          expires_at?: string | null
          id?: string
          insight_id?: string | null
          patient_fhir_id?: string | null
          prediction_id?: string | null
          priority?: string | null
          status?: string | null
          trace_id?: string | null
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recommendations_insight_id_fkey"
            columns: ["insight_id"]
            isOneToOne: false
            referencedRelation: "insights"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recommendations_patient_fhir_id_fkey"
            columns: ["patient_fhir_id"]
            isOneToOne: false
            referencedRelation: "fhir_patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recommendations_prediction_id_fkey"
            columns: ["prediction_id"]
            isOneToOne: false
            referencedRelation: "predictions"
            referencedColumns: ["id"]
          },
        ]
      }
      record_learning_events: {
        Row: {
          classified_as: string
          confidence: number | null
          created_at: string | null
          health_record_id: string | null
          id: string
          keywords_matched: Json | null
        }
        Insert: {
          classified_as: string
          confidence?: number | null
          created_at?: string | null
          health_record_id?: string | null
          id?: string
          keywords_matched?: Json | null
        }
        Update: {
          classified_as?: string
          confidence?: number | null
          created_at?: string | null
          health_record_id?: string | null
          id?: string
          keywords_matched?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "record_learning_events_health_record_id_fkey"
            columns: ["health_record_id"]
            isOneToOne: false
            referencedRelation: "health_records"
            referencedColumns: ["id"]
          },
        ]
      }
      record_metadata: {
        Row: {
          analysis_status: string | null
          analyzed_at: string | null
          confidence: number | null
          created_at: string | null
          date_of_service: string | null
          diagnoses: Json | null
          error_message: string | null
          extracted_fields: Json | null
          facility_name: string | null
          health_record_id: string
          id: string
          key_findings: Json | null
          needs_retry: boolean | null
          ocr_text: string | null
          provider_name: string | null
          recommendations: Json | null
          record_type: string | null
          summary: string | null
          tags: Json | null
          treatments: Json | null
          updated_at: string | null
          vertical: string
        }
        Insert: {
          analysis_status?: string | null
          analyzed_at?: string | null
          confidence?: number | null
          created_at?: string | null
          date_of_service?: string | null
          diagnoses?: Json | null
          error_message?: string | null
          extracted_fields?: Json | null
          facility_name?: string | null
          health_record_id: string
          id?: string
          key_findings?: Json | null
          needs_retry?: boolean | null
          ocr_text?: string | null
          provider_name?: string | null
          recommendations?: Json | null
          record_type?: string | null
          summary?: string | null
          tags?: Json | null
          treatments?: Json | null
          updated_at?: string | null
          vertical: string
        }
        Update: {
          analysis_status?: string | null
          analyzed_at?: string | null
          confidence?: number | null
          created_at?: string | null
          date_of_service?: string | null
          diagnoses?: Json | null
          error_message?: string | null
          extracted_fields?: Json | null
          facility_name?: string | null
          health_record_id?: string
          id?: string
          key_findings?: Json | null
          needs_retry?: boolean | null
          ocr_text?: string | null
          provider_name?: string | null
          recommendations?: Json | null
          record_type?: string | null
          summary?: string | null
          tags?: Json | null
          treatments?: Json | null
          updated_at?: string | null
          vertical?: string
        }
        Relationships: [
          {
            foreignKeyName: "record_metadata_health_record_id_fkey"
            columns: ["health_record_id"]
            isOneToOne: true
            referencedRelation: "health_records"
            referencedColumns: ["id"]
          },
        ]
      }
      record_tags: {
        Row: {
          category: string
          confidence: number | null
          created_at: string | null
          id: string
          record_metadata_id: string
          tag: string
        }
        Insert: {
          category: string
          confidence?: number | null
          created_at?: string | null
          id?: string
          record_metadata_id: string
          tag: string
        }
        Update: {
          category?: string
          confidence?: number | null
          created_at?: string | null
          id?: string
          record_metadata_id?: string
          tag?: string
        }
        Relationships: [
          {
            foreignKeyName: "record_tags_record_metadata_id_fkey"
            columns: ["record_metadata_id"]
            isOneToOne: false
            referencedRelation: "record_metadata"
            referencedColumns: ["id"]
          },
        ]
      }
      record_trends: {
        Row: {
          created_at: string | null
          id: string
          insights: string | null
          last_updated: string | null
          metric_name: string
          patient_id: string
          time_series: Json
          vertical: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          insights?: string | null
          last_updated?: string | null
          metric_name: string
          patient_id: string
          time_series: Json
          vertical: string
        }
        Update: {
          created_at?: string | null
          id?: string
          insights?: string | null
          last_updated?: string | null
          metric_name?: string
          patient_id?: string
          time_series?: Json
          vertical?: string
        }
        Relationships: [
          {
            foreignKeyName: "record_trends_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      record_versions: {
        Row: {
          archived_at: string | null
          current_record_id: string | null
          file_hash: string
          file_path: string
          id: string
          metadata_snapshot: Json | null
          text_hash: string | null
          version_number: number
        }
        Insert: {
          archived_at?: string | null
          current_record_id?: string | null
          file_hash: string
          file_path: string
          id?: string
          metadata_snapshot?: Json | null
          text_hash?: string | null
          version_number: number
        }
        Update: {
          archived_at?: string | null
          current_record_id?: string | null
          file_hash?: string
          file_path?: string
          id?: string
          metadata_snapshot?: Json | null
          text_hash?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "record_versions_current_record_id_fkey"
            columns: ["current_record_id"]
            isOneToOne: false
            referencedRelation: "health_records"
            referencedColumns: ["id"]
          },
        ]
      }
      search_logs: {
        Row: {
          created_at: string
          id: string
          query_params: Json
          result_count: number
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          query_params: Json
          result_count?: number
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          query_params?: Json
          result_count?: number
          user_id?: string | null
        }
        Relationships: []
      }
      semantic_cache: {
        Row: {
          expires_at: string
          key: string
          value: Json
        }
        Insert: {
          expires_at: string
          key: string
          value: Json
        }
        Update: {
          expires_at?: string
          key?: string
          value?: Json
        }
        Relationships: []
      }
      slo_status: {
        Row: {
          breached_at: string | null
          current_value: number | null
          last_updated: string | null
          slo_name: string
          status: string | null
          target_value: number
        }
        Insert: {
          breached_at?: string | null
          current_value?: number | null
          last_updated?: string | null
          slo_name: string
          status?: string | null
          target_value: number
        }
        Update: {
          breached_at?: string | null
          current_value?: number | null
          last_updated?: string | null
          slo_name?: string
          status?: string | null
          target_value?: number
        }
        Relationships: []
      }
      spatial_ref_sys: {
        Row: {
          auth_name: string | null
          auth_srid: number | null
          proj4text: string | null
          srid: number
          srtext: string | null
        }
        Insert: {
          auth_name?: string | null
          auth_srid?: number | null
          proj4text?: string | null
          srid: number
          srtext?: string | null
        }
        Update: {
          auth_name?: string | null
          auth_srid?: number | null
          proj4text?: string | null
          srid?: number
          srtext?: string | null
        }
        Relationships: []
      }
      sync_logs: {
        Row: {
          created_at: string
          id: string
          insurance_company: string
          providers_synced: number
          sync_details: Json | null
          sync_status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          insurance_company: string
          providers_synced?: number
          sync_details?: Json | null
          sync_status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          insurance_company?: string
          providers_synced?: number
          sync_details?: Json | null
          sync_status?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_auth_providers: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          is_primary: boolean | null
          last_used_at: string | null
          linked_at: string | null
          metadata: Json | null
          phone: string | null
          provider: string
          provider_user_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string
          is_primary?: boolean | null
          last_used_at?: string | null
          linked_at?: string | null
          metadata?: Json | null
          phone?: string | null
          provider: string
          provider_user_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          is_primary?: boolean | null
          last_used_at?: string | null
          linked_at?: string | null
          metadata?: Json | null
          phone?: string | null
          provider?: string
          provider_user_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_consents: {
        Row: {
          consent_scope: string
          consent_type: string
          created_at: string
          granted: boolean
          granted_at: string
          id: string
          metadata: Json | null
          resource_id: string | null
          revoked_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          consent_scope: string
          consent_type: string
          created_at?: string
          granted?: boolean
          granted_at?: string
          id?: string
          metadata?: Json | null
          resource_id?: string | null
          revoked_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          consent_scope?: string
          consent_type?: string
          created_at?: string
          granted?: boolean
          granted_at?: string
          id?: string
          metadata?: Json | null
          resource_id?: string | null
          revoked_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_family_profiles: {
        Row: {
          age: number
          auto_proxy: boolean | null
          chronic_conditions: string[] | null
          created_at: string
          date_of_birth: string | null
          gender: string | null
          has_chronic_conditions: boolean | null
          id: string
          is_dependent: boolean | null
          linked_user_id: string | null
          name: string | null
          relationship: string
          updated_at: string
          user_id: string
        }
        Insert: {
          age: number
          auto_proxy?: boolean | null
          chronic_conditions?: string[] | null
          created_at?: string
          date_of_birth?: string | null
          gender?: string | null
          has_chronic_conditions?: boolean | null
          id?: string
          is_dependent?: boolean | null
          linked_user_id?: string | null
          name?: string | null
          relationship: string
          updated_at?: string
          user_id: string
        }
        Update: {
          age?: number
          auto_proxy?: boolean | null
          chronic_conditions?: string[] | null
          created_at?: string
          date_of_birth?: string | null
          gender?: string | null
          has_chronic_conditions?: boolean | null
          id?: string
          is_dependent?: boolean | null
          linked_user_id?: string | null
          name?: string | null
          relationship?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_health_intake: {
        Row: {
          activity_days_per_week: number
          activity_minutes_per_session: number
          alcohol_binge_last_30_days: boolean
          alcohol_drinks_per_week: number
          allergies: Json
          biological_sex: string
          bmi: number | null
          completed_at: string | null
          created_at: string | null
          diagnosed_conditions: Json
          diet_style: string
          elevated_psa_history: string | null
          erectile_dysfunction: boolean | null
          fast_food_days_per_week: number
          fruits_vegetables_daily: boolean
          health_risk_score: number | null
          height_inches: number
          id: string
          last_mammogram_date: string | null
          last_pap_smear_date: string | null
          medication_list: string | null
          menopause_status: string | null
          menstrual_status: string | null
          preferred_units: string | null
          pregnancy_history: boolean | null
          prostate_issues_history: boolean | null
          risk_factors: Json | null
          sleep_hours_per_night: number
          sleep_quality: string
          surgical_history: string | null
          tobacco_quantity_per_day: number | null
          tobacco_status: string
          tobacco_years_used: number | null
          updated_at: string | null
          user_id: string
          weight_lbs: number
        }
        Insert: {
          activity_days_per_week: number
          activity_minutes_per_session: number
          alcohol_binge_last_30_days?: boolean
          alcohol_drinks_per_week?: number
          allergies?: Json
          biological_sex: string
          bmi?: number | null
          completed_at?: string | null
          created_at?: string | null
          diagnosed_conditions?: Json
          diet_style?: string
          elevated_psa_history?: string | null
          erectile_dysfunction?: boolean | null
          fast_food_days_per_week: number
          fruits_vegetables_daily: boolean
          health_risk_score?: number | null
          height_inches: number
          id?: string
          last_mammogram_date?: string | null
          last_pap_smear_date?: string | null
          medication_list?: string | null
          menopause_status?: string | null
          menstrual_status?: string | null
          preferred_units?: string | null
          pregnancy_history?: boolean | null
          prostate_issues_history?: boolean | null
          risk_factors?: Json | null
          sleep_hours_per_night: number
          sleep_quality: string
          surgical_history?: string | null
          tobacco_quantity_per_day?: number | null
          tobacco_status: string
          tobacco_years_used?: number | null
          updated_at?: string | null
          user_id: string
          weight_lbs: number
        }
        Update: {
          activity_days_per_week?: number
          activity_minutes_per_session?: number
          alcohol_binge_last_30_days?: boolean
          alcohol_drinks_per_week?: number
          allergies?: Json
          biological_sex?: string
          bmi?: number | null
          completed_at?: string | null
          created_at?: string | null
          diagnosed_conditions?: Json
          diet_style?: string
          elevated_psa_history?: string | null
          erectile_dysfunction?: boolean | null
          fast_food_days_per_week?: number
          fruits_vegetables_daily?: boolean
          health_risk_score?: number | null
          height_inches?: number
          id?: string
          last_mammogram_date?: string | null
          last_pap_smear_date?: string | null
          medication_list?: string | null
          menopause_status?: string | null
          menstrual_status?: string | null
          preferred_units?: string | null
          pregnancy_history?: boolean | null
          prostate_issues_history?: boolean | null
          risk_factors?: Json | null
          sleep_hours_per_night?: number
          sleep_quality?: string
          surgical_history?: string | null
          tobacco_quantity_per_day?: number | null
          tobacco_status?: string
          tobacco_years_used?: number | null
          updated_at?: string | null
          user_id?: string
          weight_lbs?: number
        }
        Relationships: []
      }
      user_health_momentum: {
        Row: {
          created_at: string | null
          id: string
          improving_count: number | null
          last_calculated_at: string | null
          momentum_score: number
          stable_healthy_count: number | null
          stable_unhealthy_count: number | null
          summary_text: string | null
          total_markers: number | null
          updated_at: string | null
          user_id: string
          worsening_count: number | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          improving_count?: number | null
          last_calculated_at?: string | null
          momentum_score?: number
          stable_healthy_count?: number | null
          stable_unhealthy_count?: number | null
          summary_text?: string | null
          total_markers?: number | null
          updated_at?: string | null
          user_id: string
          worsening_count?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          improving_count?: number | null
          last_calculated_at?: string | null
          momentum_score?: number
          stable_healthy_count?: number | null
          stable_unhealthy_count?: number | null
          summary_text?: string | null
          total_markers?: number | null
          updated_at?: string | null
          user_id?: string
          worsening_count?: number | null
        }
        Relationships: []
      }
      user_health_preferences: {
        Row: {
          budget_sensitivity: string | null
          created_at: string
          dental_needs: boolean | null
          frequent_doctor_visits: boolean | null
          health_priorities: string[] | null
          id: string
          max_deductible: number | null
          max_monthly_premium: number | null
          preferred_doctors: string[] | null
          preferred_networks: string[] | null
          prescription_medications: boolean | null
          specialist_needs: string[] | null
          travel_frequency: string | null
          updated_at: string
          user_id: string
          vision_needs: boolean | null
        }
        Insert: {
          budget_sensitivity?: string | null
          created_at?: string
          dental_needs?: boolean | null
          frequent_doctor_visits?: boolean | null
          health_priorities?: string[] | null
          id?: string
          max_deductible?: number | null
          max_monthly_premium?: number | null
          preferred_doctors?: string[] | null
          preferred_networks?: string[] | null
          prescription_medications?: boolean | null
          specialist_needs?: string[] | null
          travel_frequency?: string | null
          updated_at?: string
          user_id: string
          vision_needs?: boolean | null
        }
        Update: {
          budget_sensitivity?: string | null
          created_at?: string
          dental_needs?: boolean | null
          frequent_doctor_visits?: boolean | null
          health_priorities?: string[] | null
          id?: string
          max_deductible?: number | null
          max_monthly_premium?: number | null
          preferred_doctors?: string[] | null
          preferred_networks?: string[] | null
          prescription_medications?: boolean | null
          specialist_needs?: string[] | null
          travel_frequency?: string | null
          updated_at?: string
          user_id?: string
          vision_needs?: boolean | null
        }
        Relationships: []
      }
      user_health_score: {
        Row: {
          category_scores: Json
          created_at: string | null
          id: string
          last_calculated_at: string | null
          lifestyle_modifier: number | null
          markers_per_category: Json | null
          overall_score: number
          score_tier: string | null
          summary_text: string | null
          total_markers_analyzed: number | null
          trend_delta: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          category_scores?: Json
          created_at?: string | null
          id?: string
          last_calculated_at?: string | null
          lifestyle_modifier?: number | null
          markers_per_category?: Json | null
          overall_score: number
          score_tier?: string | null
          summary_text?: string | null
          total_markers_analyzed?: number | null
          trend_delta?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category_scores?: Json
          created_at?: string | null
          id?: string
          last_calculated_at?: string | null
          lifestyle_modifier?: number | null
          markers_per_category?: Json | null
          overall_score?: number
          score_tier?: string | null
          summary_text?: string | null
          total_markers_analyzed?: number | null
          trend_delta?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_health_score_history: {
        Row: {
          category_scores: Json | null
          created_at: string | null
          id: string
          markers_per_category: Json | null
          momentum_delta: number | null
          out_of_range_count: number | null
          out_of_range_percentage: number | null
          overall_score: number
          score_tier: string | null
          summary_text: string | null
          test_date: string
          total_markers_analyzed: number | null
          user_id: string
        }
        Insert: {
          category_scores?: Json | null
          created_at?: string | null
          id?: string
          markers_per_category?: Json | null
          momentum_delta?: number | null
          out_of_range_count?: number | null
          out_of_range_percentage?: number | null
          overall_score: number
          score_tier?: string | null
          summary_text?: string | null
          test_date: string
          total_markers_analyzed?: number | null
          user_id: string
        }
        Update: {
          category_scores?: Json | null
          created_at?: string | null
          id?: string
          markers_per_category?: Json | null
          momentum_delta?: number | null
          out_of_range_count?: number | null
          out_of_range_percentage?: number | null
          overall_score?: number
          score_tier?: string | null
          summary_text?: string | null
          test_date?: string
          total_markers_analyzed?: number | null
          user_id?: string
        }
        Relationships: []
      }
      user_integrations: {
        Row: {
          access_token: string | null
          created_at: string
          error_message: string | null
          expires_at: string | null
          id: string
          last_sync: string | null
          provider: string
          refresh_token: string | null
          status: string | null
          sync_status: string | null
          token_type: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          access_token?: string | null
          created_at?: string
          error_message?: string | null
          expires_at?: string | null
          id?: string
          last_sync?: string | null
          provider: string
          refresh_token?: string | null
          status?: string | null
          sync_status?: string | null
          token_type?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string | null
          created_at?: string
          error_message?: string | null
          expires_at?: string | null
          id?: string
          last_sync?: string | null
          provider?: string
          refresh_token?: string | null
          status?: string | null
          sync_status?: string | null
          token_type?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_pharmacy_prefs: {
        Row: {
          created_at: string
          home_zip: string | null
          insurance_plan_id: string | null
          preferred_pharmacy_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          home_zip?: string | null
          insurance_plan_id?: string | null
          preferred_pharmacy_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          home_zip?: string | null
          insurance_plan_id?: string | null
          preferred_pharmacy_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_policies: {
        Row: {
          created_at: string
          enrollment_date: string
          id: string
          policy_id: string
          status: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          enrollment_date?: string
          id?: string
          policy_id: string
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          enrollment_date?: string
          id?: string
          policy_id?: string
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_policies_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "insurance_policies"
            referencedColumns: ["id"]
          },
        ]
      }
      user_primary_providers: {
        Row: {
          created_at: string
          designated_at: string
          id: string
          provider_address: string | null
          provider_id: string
          provider_name: string
          provider_phone: string | null
          provider_specialty: string | null
          provider_type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          designated_at?: string
          id?: string
          provider_address?: string | null
          provider_id: string
          provider_name: string
          provider_phone?: string | null
          provider_specialty?: string | null
          provider_type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          designated_at?: string
          id?: string
          provider_address?: string | null
          provider_id?: string
          provider_name?: string
          provider_phone?: string | null
          provider_specialty?: string | null
          provider_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_provider_prefs: {
        Row: {
          created_at: string | null
          updated_at: string | null
          user_id: string
          weight_availability: number | null
          weight_distance: number | null
          weight_in_network: number | null
          weight_patient_prefs: number | null
          weight_rating: number | null
        }
        Insert: {
          created_at?: string | null
          updated_at?: string | null
          user_id: string
          weight_availability?: number | null
          weight_distance?: number | null
          weight_in_network?: number | null
          weight_patient_prefs?: number | null
          weight_rating?: number | null
        }
        Update: {
          created_at?: string | null
          updated_at?: string | null
          user_id?: string
          weight_availability?: number | null
          weight_distance?: number | null
          weight_in_network?: number | null
          weight_patient_prefs?: number | null
          weight_rating?: number | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          expires_at: string | null
          granted_at: string | null
          granted_by: string | null
          id: string
          metadata: Json | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          expires_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          metadata?: Json | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          metadata?: Json | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      app_geography_columns: {
        Row: {
          coord_dimension: number | null
          f_geography_column: unknown
          f_table_catalog: string | null
          f_table_name: unknown
          f_table_schema: unknown
          srid: number | null
          type: string | null
        }
        Relationships: []
      }
      app_geometry_columns: {
        Row: {
          coord_dimension: number | null
          f_geometry_column: unknown
          f_table_catalog: string | null
          f_table_name: unknown
          f_table_schema: unknown
          srid: number | null
          type: string | null
        }
        Relationships: []
      }
      geography_columns: {
        Row: {
          coord_dimension: number | null
          f_geography_column: unknown
          f_table_catalog: unknown
          f_table_name: unknown
          f_table_schema: unknown
          srid: number | null
          type: string | null
        }
        Relationships: []
      }
      geometry_columns: {
        Row: {
          coord_dimension: number | null
          f_geometry_column: unknown
          f_table_catalog: string | null
          f_table_name: unknown
          f_table_schema: unknown
          srid: number | null
          type: string | null
        }
        Insert: {
          coord_dimension?: number | null
          f_geometry_column?: unknown
          f_table_catalog?: string | null
          f_table_name?: unknown
          f_table_schema?: unknown
          srid?: number | null
          type?: string | null
        }
        Update: {
          coord_dimension?: number | null
          f_geometry_column?: unknown
          f_table_catalog?: string | null
          f_table_name?: unknown
          f_table_schema?: unknown
          srid?: number | null
          type?: string | null
        }
        Relationships: []
      }
      usage_daily_per_business: {
        Row: {
          active_users: number | null
          agent_runs: number | null
          business_id: string | null
          date: string | null
          features_used: number | null
          recommendations_accepted: number | null
          recommendations_declined: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_app_events_business"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      v_offices_public: {
        Row: {
          city: string | null
          created_at: string | null
          email: string | null
          id: string | null
          is_active: boolean | null
          latitude: number | null
          longitude: number | null
          office_name: string | null
          phone: string | null
          postal_code: string | null
          state: string | null
          street_address: string | null
          website: string | null
        }
        Insert: {
          city?: string | null
          created_at?: string | null
          email?: string | null
          id?: string | null
          is_active?: boolean | null
          latitude?: number | null
          longitude?: number | null
          office_name?: string | null
          phone?: string | null
          postal_code?: string | null
          state?: string | null
          street_address?: string | null
          website?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string | null
          email?: string | null
          id?: string | null
          is_active?: boolean | null
          latitude?: number | null
          longitude?: number | null
          office_name?: string | null
          phone?: string | null
          postal_code?: string | null
          state?: string | null
          street_address?: string | null
          website?: string | null
        }
        Relationships: []
      }
      v_providers_public: {
        Row: {
          accepts_new_patients: boolean | null
          created_at: string | null
          first_name: string | null
          id: string | null
          is_active: boolean | null
          languages: string[] | null
          last_name: string | null
          provider_type: string | null
          rating: number | null
          specialties: string[] | null
        }
        Insert: {
          accepts_new_patients?: boolean | null
          created_at?: string | null
          first_name?: string | null
          id?: string | null
          is_active?: boolean | null
          languages?: string[] | null
          last_name?: string | null
          provider_type?: string | null
          rating?: number | null
          specialties?: string[] | null
        }
        Update: {
          accepts_new_patients?: boolean | null
          created_at?: string | null
          first_name?: string | null
          id?: string | null
          is_active?: boolean | null
          languages?: string[] | null
          last_name?: string | null
          provider_type?: string | null
          rating?: number | null
          specialties?: string[] | null
        }
        Relationships: []
      }
      v_security_dashboard: {
        Row: {
          description: string | null
          metric_type: string | null
          metric_value: number | null
        }
        Relationships: []
      }
      v_usage_daily_per_business: {
        Row: {
          active_users: number | null
          agent_runs: number | null
          business_id: string | null
          date: string | null
          features_used: number | null
          recommendations_accepted: number | null
          recommendations_declined: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_app_events_business"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      _postgis_deprecate: {
        Args: { newname: string; oldname: string; version: string }
        Returns: undefined
      }
      _postgis_index_extent: {
        Args: { col: string; tbl: unknown }
        Returns: unknown
      }
      _postgis_pgsql_version: { Args: never; Returns: string }
      _postgis_scripts_pgsql_version: { Args: never; Returns: string }
      _postgis_selectivity: {
        Args: { att_name: string; geom: unknown; mode?: string; tbl: unknown }
        Returns: number
      }
      _postgis_stats: {
        Args: { ""?: string; att_name: string; tbl: unknown }
        Returns: string
      }
      _st_3dintersects: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_contains: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_containsproperly: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_coveredby:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      _st_covers:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      _st_crosses: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_dwithin: {
        Args: {
          geog1: unknown
          geog2: unknown
          tolerance: number
          use_spheroid?: boolean
        }
        Returns: boolean
      }
      _st_equals: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      _st_intersects: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_linecrossingdirection: {
        Args: { line1: unknown; line2: unknown }
        Returns: number
      }
      _st_longestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      _st_maxdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      _st_orderingequals: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_overlaps: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_sortablehash: { Args: { geom: unknown }; Returns: number }
      _st_touches: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      _st_voronoi: {
        Args: {
          clip?: unknown
          g1: unknown
          return_polygons?: boolean
          tolerance?: number
        }
        Returns: unknown
      }
      _st_within: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      addauth: { Args: { "": string }; Returns: boolean }
      addgeometrycolumn:
        | {
            Args: {
              column_name: string
              new_dim: number
              new_srid: number
              new_type: string
              schema_name: string
              table_name: string
              use_typmod?: boolean
            }
            Returns: string
          }
        | {
            Args: {
              column_name: string
              new_dim: number
              new_srid: number
              new_type: string
              table_name: string
              use_typmod?: boolean
            }
            Returns: string
          }
        | {
            Args: {
              catalog_name: string
              column_name: string
              new_dim: number
              new_srid_in: number
              new_type: string
              schema_name: string
              table_name: string
              use_typmod?: boolean
            }
            Returns: string
          }
      all_providers_within_radius: {
        Args: {
          p_insurance_name?: string
          p_lat: number
          p_lon: number
          p_miles: number
          p_page?: number
          p_page_size?: number
          p_provider_type?: string
        }
        Returns: {
          accepts_new_patients: boolean
          address: string
          business_name: string
          business_type: string
          city: string
          distance_miles: number
          first_name: string
          last_name: string
          latitude: number
          longitude: number
          phone: string
          provider_id: string
          provider_type: string
          rating: number
          source_type: string
          specialty: string
          state: string
          total_count: number
          zip_code: string
        }[]
      }
      audit_sensitive_operation: {
        Args: {
          additional_data?: Json
          operation_type: string
          record_id?: string
          table_name: string
        }
        Returns: undefined
      }
      calculate_ab_test_significance: {
        Args: {
          experiment_id_param: string
          variant_a_id: string
          variant_b_id: string
        }
        Returns: Json
      }
      check_api_rate_limit: {
        Args: {
          api_endpoint: string
          max_calls?: number
          time_window_minutes?: number
          user_id: string
        }
        Returns: boolean
      }
      check_rate_limit:
        | {
            Args: {
              max_requests?: number
              operation_type: string
              time_window_minutes?: number
              user_identifier: string
            }
            Returns: boolean
          }
        | {
            Args: {
              p_endpoint: string
              p_limit?: number
              p_user_id: string
              p_window_minutes?: number
            }
            Returns: boolean
          }
      check_user_permission: {
        Args: {
          check_user_id: string
          permission_type: string
          resource_id?: string
        }
        Returns: boolean
      }
      clean_expired_pharmacy_prices: { Args: never; Returns: undefined }
      cleanup_expired_admin_sessions: { Args: never; Returns: undefined }
      cleanup_expired_admin_tokens: { Args: never; Returns: undefined }
      cleanup_expired_data: { Args: never; Returns: undefined }
      current_user_authenticated: { Args: never; Returns: boolean }
      detect_suspicious_activity: {
        Args: { check_user_id: string; time_window_hours?: number }
        Returns: Json
      }
      disablelongtransactions: { Args: never; Returns: string }
      dropgeometrycolumn:
        | {
            Args: {
              column_name: string
              schema_name: string
              table_name: string
            }
            Returns: string
          }
        | { Args: { column_name: string; table_name: string }; Returns: string }
        | {
            Args: {
              catalog_name: string
              column_name: string
              schema_name: string
              table_name: string
            }
            Returns: string
          }
      dropgeometrytable:
        | { Args: { schema_name: string; table_name: string }; Returns: string }
        | { Args: { table_name: string }; Returns: string }
        | {
            Args: {
              catalog_name: string
              schema_name: string
              table_name: string
            }
            Returns: string
          }
      earth: { Args: never; Returns: number }
      enablelongtransactions: { Args: never; Returns: string }
      end_impersonation: { Args: { session_id: string }; Returns: boolean }
      equals: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      fn_ingest_message: { Args: { payload: Json }; Returns: string }
      geometry: { Args: { "": string }; Returns: unknown }
      geometry_above: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_below: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_cmp: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      geometry_contained_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_contains: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_contains_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_distance_box: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      geometry_distance_centroid: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      geometry_eq: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_ge: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_gt: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_le: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_left: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_lt: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overabove: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overbelow: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overlaps: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overlaps_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overleft: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_overright: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_right: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_same: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_same_3d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geometry_within: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      geomfromewkt: { Args: { "": string }; Returns: unknown }
      get_auth_user_email: { Args: never; Returns: string }
      get_my_insurance_benefits: {
        Args: never
        Returns: {
          analysis_id: string
          analyzed_at: string
          confidence: number
          coverage_type: string
          document_id: string
          filename: string
          summary_json: Json
        }[]
      }
      get_providers_secure: {
        Args: { max_results?: number; search_term?: string }
        Returns: {
          office_city: string
          office_state: string
          provider_id: string
          provider_name: string
          specialty: string
        }[]
      }
      get_security_status: {
        Args: never
        Returns: {
          check_type: string
          details: Json
          status: string
        }[]
      }
      get_table_counts: {
        Args: never
        Returns: {
          row_count: number
          table_name: string
        }[]
      }
      get_user_insurance_benefits: {
        Args: { target_user_id?: string }
        Returns: {
          analysis_id: string
          analyzed_at: string
          confidence: number
          coverage_type: string
          document_id: string
          filename: string
          summary_json: Json
        }[]
      }
      get_user_portals: { Args: { _user_id: string }; Returns: string[] }
      gettransactionid: { Args: never; Returns: unknown }
      has_admin_access: { Args: { user_id: string }; Returns: boolean }
      has_portal_access: {
        Args: { _portal: string; _user_id: string }
        Returns: boolean
      }
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
      haversine_miles: {
        Args: { lat1: number; lat2: number; lon1: number; lon2: number }
        Returns: number
      }
      import_pharmacy_data: {
        Args: never
        Returns: {
          errors: number
          inserted: number
          processed: number
        }[]
      }
      is_admin: { Args: { check_user_id: string }; Returns: boolean }
      is_business_user: { Args: { user_id: string }; Returns: boolean }
      is_linked_provider_for_patient: {
        Args: { patient_user_id: string }
        Returns: boolean
      }
      is_own_business_profile: {
        Args: { profile_user_id: string }
        Returns: boolean
      }
      is_practice_primary_admin: {
        Args: { practice_uuid: string }
        Returns: boolean
      }
      is_practice_team_member: {
        Args: { practice_uuid: string }
        Returns: boolean
      }
      log_security_event: {
        Args: { details?: Json; event_type: string; severity?: string }
        Returns: undefined
      }
      log_sensitive_access:
        | {
            Args: { operation: string; record_id?: string; table_name: string }
            Returns: undefined
          }
        | {
            Args: {
              p_action: string
              p_entity: string
              p_entity_id?: string
              p_metadata?: Json
            }
            Returns: undefined
          }
      longtransactionsenabled: { Args: never; Returns: boolean }
      match_health_records: {
        Args: {
          filter_user_id?: string
          match_count: number
          match_threshold: number
          query_embedding: string
        }
        Returns: {
          category: string
          file_name: string
          id: string
          ocr_text: string
          provider_type: string
          similarity: number
          upload_date: string
        }[]
      }
      match_policy_sections: {
        Args: {
          filter_policy_ids?: string[]
          filter_vertical?: string
          match_count?: number
          match_threshold?: number
          query_embedding: string
        }
        Returns: {
          content: string
          id: string
          policy_id: string
          section_ref: string
          similarity: number
          title: string
        }[]
      }
      populate_geometry_columns:
        | { Args: { use_typmod?: boolean }; Returns: string }
        | { Args: { tbl_oid: unknown; use_typmod?: boolean }; Returns: number }
      postgis_constraint_dims: {
        Args: { geomcolumn: string; geomschema: string; geomtable: string }
        Returns: number
      }
      postgis_constraint_srid: {
        Args: { geomcolumn: string; geomschema: string; geomtable: string }
        Returns: number
      }
      postgis_constraint_type: {
        Args: { geomcolumn: string; geomschema: string; geomtable: string }
        Returns: string
      }
      postgis_extensions_upgrade: { Args: never; Returns: string }
      postgis_full_version: { Args: never; Returns: string }
      postgis_geos_version: { Args: never; Returns: string }
      postgis_lib_build_date: { Args: never; Returns: string }
      postgis_lib_revision: { Args: never; Returns: string }
      postgis_lib_version: { Args: never; Returns: string }
      postgis_libjson_version: { Args: never; Returns: string }
      postgis_liblwgeom_version: { Args: never; Returns: string }
      postgis_libprotobuf_version: { Args: never; Returns: string }
      postgis_libxml_version: { Args: never; Returns: string }
      postgis_proj_version: { Args: never; Returns: string }
      postgis_scripts_build_date: { Args: never; Returns: string }
      postgis_scripts_installed: { Args: never; Returns: string }
      postgis_scripts_released: { Args: never; Returns: string }
      postgis_svn_version: { Args: never; Returns: string }
      postgis_type_name: {
        Args: {
          coord_dimension: number
          geomname: string
          use_new_name?: boolean
        }
        Returns: string
      }
      postgis_version: { Args: never; Returns: string }
      postgis_wagyu_version: { Args: never; Returns: string }
      providers_search: {
        Args: {
          p_after_id?: string
          p_city?: string
          p_insurance_plan?: string
          p_limit?: number
          p_radius_mi?: number
          p_specialties?: string[]
          p_zip?: string
        }
        Returns: {
          city: string
          distance_mi: number
          in_network: boolean
          name: string
          office_id: string
          provider_id: string
          rating: number
          specialty: string
          zip: string
        }[]
      }
      providers_within_radius: {
        Args: {
          p_insurance_name?: string
          p_lat: number
          p_lon: number
          p_miles: number
          p_page?: number
          p_page_size?: number
          p_provider_type?: string
        }
        Returns: {
          accepts_new_patients: boolean
          city: string
          distance_miles: number
          first_name: string
          languages: string[]
          last_name: string
          latitude: number
          longitude: number
          office_id: string
          office_name: string
          phone: string
          postal_code: string
          provider_id: string
          provider_type: string
          rating: number
          specialties: string[]
          state: string
          street_address: string
          total_count: number
          website: string
        }[]
      }
      refresh_usage_daily: { Args: never; Returns: undefined }
      search_pharmacies: {
        Args: {
          latitude_center?: number
          limit_results?: number
          longitude_center?: number
          offset_results?: number
          radius_miles?: number
          search_city?: string
          search_state?: string
          search_term?: string
          search_zip?: string
        }
        Returns: {
          address: string
          address2: string
          city: string
          distance_miles: number
          id: string
          latitude: number
          longitude: number
          name: string
          npi: string
          organization_name: string
          state: string
          telephone: string
          website: string
          zip: string
        }[]
      }
      security_report: {
        Args: never
        Returns: {
          check_name: string
          details: string
          status: string
        }[]
      }
      show_limit: { Args: never; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      st_3dclosestpoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_3ddistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_3dintersects: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_3dlongestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_3dmakebox: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_3dmaxdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_3dshortestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_addpoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_angle:
        | { Args: { line1: unknown; line2: unknown }; Returns: number }
        | {
            Args: { pt1: unknown; pt2: unknown; pt3: unknown; pt4?: unknown }
            Returns: number
          }
      st_area:
        | { Args: { geog: unknown; use_spheroid?: boolean }; Returns: number }
        | { Args: { "": string }; Returns: number }
      st_asencodedpolyline: {
        Args: { geom: unknown; nprecision?: number }
        Returns: string
      }
      st_asewkt: { Args: { "": string }; Returns: string }
      st_asgeojson:
        | {
            Args: {
              geom_column?: string
              maxdecimaldigits?: number
              pretty_bool?: boolean
              r: Record<string, unknown>
            }
            Returns: string
          }
        | {
            Args: { geom: unknown; maxdecimaldigits?: number; options?: number }
            Returns: string
          }
        | {
            Args: { geog: unknown; maxdecimaldigits?: number; options?: number }
            Returns: string
          }
        | { Args: { "": string }; Returns: string }
      st_asgml:
        | {
            Args: { geom: unknown; maxdecimaldigits?: number; options?: number }
            Returns: string
          }
        | {
            Args: {
              geom: unknown
              id?: string
              maxdecimaldigits?: number
              nprefix?: string
              options?: number
              version: number
            }
            Returns: string
          }
        | {
            Args: {
              geog: unknown
              id?: string
              maxdecimaldigits?: number
              nprefix?: string
              options?: number
              version: number
            }
            Returns: string
          }
        | {
            Args: {
              geog: unknown
              id?: string
              maxdecimaldigits?: number
              nprefix?: string
              options?: number
            }
            Returns: string
          }
        | { Args: { "": string }; Returns: string }
      st_askml:
        | {
            Args: { geom: unknown; maxdecimaldigits?: number; nprefix?: string }
            Returns: string
          }
        | {
            Args: { geog: unknown; maxdecimaldigits?: number; nprefix?: string }
            Returns: string
          }
        | { Args: { "": string }; Returns: string }
      st_aslatlontext: {
        Args: { geom: unknown; tmpl?: string }
        Returns: string
      }
      st_asmarc21: { Args: { format?: string; geom: unknown }; Returns: string }
      st_asmvtgeom: {
        Args: {
          bounds: unknown
          buffer?: number
          clip_geom?: boolean
          extent?: number
          geom: unknown
        }
        Returns: unknown
      }
      st_assvg:
        | {
            Args: { geom: unknown; maxdecimaldigits?: number; rel?: number }
            Returns: string
          }
        | {
            Args: { geog: unknown; maxdecimaldigits?: number; rel?: number }
            Returns: string
          }
        | { Args: { "": string }; Returns: string }
      st_astext: { Args: { "": string }; Returns: string }
      st_astwkb:
        | {
            Args: {
              geom: unknown[]
              ids: number[]
              prec?: number
              prec_m?: number
              prec_z?: number
              with_boxes?: boolean
              with_sizes?: boolean
            }
            Returns: string
          }
        | {
            Args: {
              geom: unknown
              prec?: number
              prec_m?: number
              prec_z?: number
              with_boxes?: boolean
              with_sizes?: boolean
            }
            Returns: string
          }
      st_asx3d: {
        Args: { geom: unknown; maxdecimaldigits?: number; options?: number }
        Returns: string
      }
      st_azimuth:
        | { Args: { geom1: unknown; geom2: unknown }; Returns: number }
        | { Args: { geog1: unknown; geog2: unknown }; Returns: number }
      st_boundingdiagonal: {
        Args: { fits?: boolean; geom: unknown }
        Returns: unknown
      }
      st_buffer:
        | {
            Args: { geom: unknown; options?: string; radius: number }
            Returns: unknown
          }
        | {
            Args: { geom: unknown; quadsegs: number; radius: number }
            Returns: unknown
          }
      st_centroid: { Args: { "": string }; Returns: unknown }
      st_clipbybox2d: {
        Args: { box: unknown; geom: unknown }
        Returns: unknown
      }
      st_closestpoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_collect: { Args: { geom1: unknown; geom2: unknown }; Returns: unknown }
      st_concavehull: {
        Args: {
          param_allow_holes?: boolean
          param_geom: unknown
          param_pctconvex: number
        }
        Returns: unknown
      }
      st_contains: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_containsproperly: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_coorddim: { Args: { geometry: unknown }; Returns: number }
      st_coveredby:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_covers:
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_crosses: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_curvetoline: {
        Args: { flags?: number; geom: unknown; tol?: number; toltype?: number }
        Returns: unknown
      }
      st_delaunaytriangles: {
        Args: { flags?: number; g1: unknown; tolerance?: number }
        Returns: unknown
      }
      st_difference: {
        Args: { geom1: unknown; geom2: unknown; gridsize?: number }
        Returns: unknown
      }
      st_disjoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_distance:
        | { Args: { geom1: unknown; geom2: unknown }; Returns: number }
        | {
            Args: { geog1: unknown; geog2: unknown; use_spheroid?: boolean }
            Returns: number
          }
      st_distancesphere:
        | { Args: { geom1: unknown; geom2: unknown }; Returns: number }
        | {
            Args: { geom1: unknown; geom2: unknown; radius: number }
            Returns: number
          }
      st_distancespheroid: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_dwithin: {
        Args: {
          geog1: unknown
          geog2: unknown
          tolerance: number
          use_spheroid?: boolean
        }
        Returns: boolean
      }
      st_equals: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_expand:
        | {
            Args: {
              dm?: number
              dx: number
              dy: number
              dz?: number
              geom: unknown
            }
            Returns: unknown
          }
        | {
            Args: { box: unknown; dx: number; dy: number; dz?: number }
            Returns: unknown
          }
        | { Args: { box: unknown; dx: number; dy: number }; Returns: unknown }
      st_force3d: { Args: { geom: unknown; zvalue?: number }; Returns: unknown }
      st_force3dm: {
        Args: { geom: unknown; mvalue?: number }
        Returns: unknown
      }
      st_force3dz: {
        Args: { geom: unknown; zvalue?: number }
        Returns: unknown
      }
      st_force4d: {
        Args: { geom: unknown; mvalue?: number; zvalue?: number }
        Returns: unknown
      }
      st_generatepoints:
        | { Args: { area: unknown; npoints: number }; Returns: unknown }
        | {
            Args: { area: unknown; npoints: number; seed: number }
            Returns: unknown
          }
      st_geogfromtext: { Args: { "": string }; Returns: unknown }
      st_geographyfromtext: { Args: { "": string }; Returns: unknown }
      st_geohash:
        | { Args: { geom: unknown; maxchars?: number }; Returns: string }
        | { Args: { geog: unknown; maxchars?: number }; Returns: string }
      st_geomcollfromtext: { Args: { "": string }; Returns: unknown }
      st_geometricmedian: {
        Args: {
          fail_if_not_converged?: boolean
          g: unknown
          max_iter?: number
          tolerance?: number
        }
        Returns: unknown
      }
      st_geometryfromtext: { Args: { "": string }; Returns: unknown }
      st_geomfromewkt: { Args: { "": string }; Returns: unknown }
      st_geomfromgeojson:
        | { Args: { "": Json }; Returns: unknown }
        | { Args: { "": Json }; Returns: unknown }
        | { Args: { "": string }; Returns: unknown }
      st_geomfromgml: { Args: { "": string }; Returns: unknown }
      st_geomfromkml: { Args: { "": string }; Returns: unknown }
      st_geomfrommarc21: { Args: { marc21xml: string }; Returns: unknown }
      st_geomfromtext: { Args: { "": string }; Returns: unknown }
      st_gmltosql: { Args: { "": string }; Returns: unknown }
      st_hasarc: { Args: { geometry: unknown }; Returns: boolean }
      st_hausdorffdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_hexagon: {
        Args: { cell_i: number; cell_j: number; origin?: unknown; size: number }
        Returns: unknown
      }
      st_hexagongrid: {
        Args: { bounds: unknown; size: number }
        Returns: Record<string, unknown>[]
      }
      st_interpolatepoint: {
        Args: { line: unknown; point: unknown }
        Returns: number
      }
      st_intersection: {
        Args: { geom1: unknown; geom2: unknown; gridsize?: number }
        Returns: unknown
      }
      st_intersects:
        | { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
        | { Args: { geog1: unknown; geog2: unknown }; Returns: boolean }
      st_isvaliddetail: {
        Args: { flags?: number; geom: unknown }
        Returns: Database["public"]["CompositeTypes"]["valid_detail"]
        SetofOptions: {
          from: "*"
          to: "valid_detail"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      st_length:
        | { Args: { geog: unknown; use_spheroid?: boolean }; Returns: number }
        | { Args: { "": string }; Returns: number }
      st_letters: { Args: { font?: Json; letters: string }; Returns: unknown }
      st_linecrossingdirection: {
        Args: { line1: unknown; line2: unknown }
        Returns: number
      }
      st_linefromencodedpolyline: {
        Args: { nprecision?: number; txtin: string }
        Returns: unknown
      }
      st_linefromtext: { Args: { "": string }; Returns: unknown }
      st_linelocatepoint: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_linetocurve: { Args: { geometry: unknown }; Returns: unknown }
      st_locatealong: {
        Args: { geometry: unknown; leftrightoffset?: number; measure: number }
        Returns: unknown
      }
      st_locatebetween: {
        Args: {
          frommeasure: number
          geometry: unknown
          leftrightoffset?: number
          tomeasure: number
        }
        Returns: unknown
      }
      st_locatebetweenelevations: {
        Args: { fromelevation: number; geometry: unknown; toelevation: number }
        Returns: unknown
      }
      st_longestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_makebox2d: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_makeline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_makevalid: {
        Args: { geom: unknown; params: string }
        Returns: unknown
      }
      st_maxdistance: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: number
      }
      st_minimumboundingcircle: {
        Args: { inputgeom: unknown; segs_per_quarter?: number }
        Returns: unknown
      }
      st_mlinefromtext: { Args: { "": string }; Returns: unknown }
      st_mpointfromtext: { Args: { "": string }; Returns: unknown }
      st_mpolyfromtext: { Args: { "": string }; Returns: unknown }
      st_multilinestringfromtext: { Args: { "": string }; Returns: unknown }
      st_multipointfromtext: { Args: { "": string }; Returns: unknown }
      st_multipolygonfromtext: { Args: { "": string }; Returns: unknown }
      st_node: { Args: { g: unknown }; Returns: unknown }
      st_normalize: { Args: { geom: unknown }; Returns: unknown }
      st_offsetcurve: {
        Args: { distance: number; line: unknown; params?: string }
        Returns: unknown
      }
      st_orderingequals: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_overlaps: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: boolean
      }
      st_perimeter: {
        Args: { geog: unknown; use_spheroid?: boolean }
        Returns: number
      }
      st_pointfromtext: { Args: { "": string }; Returns: unknown }
      st_pointm: {
        Args: {
          mcoordinate: number
          srid?: number
          xcoordinate: number
          ycoordinate: number
        }
        Returns: unknown
      }
      st_pointz: {
        Args: {
          srid?: number
          xcoordinate: number
          ycoordinate: number
          zcoordinate: number
        }
        Returns: unknown
      }
      st_pointzm: {
        Args: {
          mcoordinate: number
          srid?: number
          xcoordinate: number
          ycoordinate: number
          zcoordinate: number
        }
        Returns: unknown
      }
      st_polyfromtext: { Args: { "": string }; Returns: unknown }
      st_polygonfromtext: { Args: { "": string }; Returns: unknown }
      st_project: {
        Args: { azimuth: number; distance: number; geog: unknown }
        Returns: unknown
      }
      st_quantizecoordinates: {
        Args: {
          g: unknown
          prec_m?: number
          prec_x: number
          prec_y?: number
          prec_z?: number
        }
        Returns: unknown
      }
      st_reduceprecision: {
        Args: { geom: unknown; gridsize: number }
        Returns: unknown
      }
      st_relate: { Args: { geom1: unknown; geom2: unknown }; Returns: string }
      st_removerepeatedpoints: {
        Args: { geom: unknown; tolerance?: number }
        Returns: unknown
      }
      st_segmentize: {
        Args: { geog: unknown; max_segment_length: number }
        Returns: unknown
      }
      st_setsrid:
        | { Args: { geom: unknown; srid: number }; Returns: unknown }
        | { Args: { geog: unknown; srid: number }; Returns: unknown }
      st_sharedpaths: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_shortestline: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_simplifypolygonhull: {
        Args: { geom: unknown; is_outer?: boolean; vertex_fraction: number }
        Returns: unknown
      }
      st_split: { Args: { geom1: unknown; geom2: unknown }; Returns: unknown }
      st_square: {
        Args: { cell_i: number; cell_j: number; origin?: unknown; size: number }
        Returns: unknown
      }
      st_squaregrid: {
        Args: { bounds: unknown; size: number }
        Returns: Record<string, unknown>[]
      }
      st_srid:
        | { Args: { geom: unknown }; Returns: number }
        | { Args: { geog: unknown }; Returns: number }
      st_subdivide: {
        Args: { geom: unknown; gridsize?: number; maxvertices?: number }
        Returns: unknown[]
      }
      st_swapordinates: {
        Args: { geom: unknown; ords: unknown }
        Returns: unknown
      }
      st_symdifference: {
        Args: { geom1: unknown; geom2: unknown; gridsize?: number }
        Returns: unknown
      }
      st_symmetricdifference: {
        Args: { geom1: unknown; geom2: unknown }
        Returns: unknown
      }
      st_tileenvelope: {
        Args: {
          bounds?: unknown
          margin?: number
          x: number
          y: number
          zoom: number
        }
        Returns: unknown
      }
      st_touches: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_transform:
        | { Args: { geom: unknown; to_proj: string }; Returns: unknown }
        | {
            Args: { from_proj: string; geom: unknown; to_srid: number }
            Returns: unknown
          }
        | {
            Args: { from_proj: string; geom: unknown; to_proj: string }
            Returns: unknown
          }
      st_triangulatepolygon: { Args: { g1: unknown }; Returns: unknown }
      st_union:
        | { Args: { geom1: unknown; geom2: unknown }; Returns: unknown }
        | {
            Args: { geom1: unknown; geom2: unknown; gridsize: number }
            Returns: unknown
          }
      st_voronoilines: {
        Args: { extend_to?: unknown; g1: unknown; tolerance?: number }
        Returns: unknown
      }
      st_voronoipolygons: {
        Args: { extend_to?: unknown; g1: unknown; tolerance?: number }
        Returns: unknown
      }
      st_within: { Args: { geom1: unknown; geom2: unknown }; Returns: boolean }
      st_wkbtosql: { Args: { wkb: string }; Returns: unknown }
      st_wkttosql: { Args: { "": string }; Returns: unknown }
      st_wrapx: {
        Args: { geom: unknown; move: number; wrap: number }
        Returns: unknown
      }
      start_impersonation: {
        Args: { impersonation_reason: string; target_user: string }
        Returns: string
      }
      unlockrows: { Args: { "": string }; Returns: number }
      update_security_settings: {
        Args: {
          admin_user_id?: string
          setting_key: string
          setting_value: Json
        }
        Returns: boolean
      }
      updategeometrysrid: {
        Args: {
          catalogn_name: string
          column_name: string
          new_srid_in: number
          schema_name: string
          table_name: string
        }
        Returns: string
      }
      user_has_business_admin_role: {
        Args: { check_account_id: string; check_user_id: string }
        Returns: boolean
      }
      user_has_messaged_provider: {
        Args: { provider_uuid: string }
        Returns: boolean
      }
      user_owns_provider: { Args: { provider_uuid: string }; Returns: boolean }
      validate_healthcare_input: {
        Args: { input_data: Json; required_fields: string[] }
        Returns: boolean
      }
      validate_input_length: {
        Args: { field_name?: string; input_text: string; max_length?: number }
        Returns: boolean
      }
    }
    Enums: {
      analysis_status: "pending" | "success" | "error"
      app_role:
        | "business_admin"
        | "business_staff"
        | "user"
        | "admin"
        | "practice_owner"
        | "front_desk"
        | "clinical_staff"
        | "billing_finance"
        | "marketing_manager"
        | "support_staff"
        | "super_admin"
        | "support_admin"
        | "analytics_admin"
        | "billing_admin"
      claim_status: "pending" | "approved" | "denied" | "processing"
      connection_status: "pending" | "connected" | "failed"
      consent_purpose:
        | "treatment"
        | "payment"
        | "operations"
        | "research"
        | "marketing"
        | "insight"
        | "prediction"
        | "recommendation"
      coverage_type: "medical" | "dental" | "vision" | "rx" | "other"
      dental_subtype:
        | "general"
        | "pediatric"
        | "ortho"
        | "endo"
        | "oral_surgery"
        | "perio"
        | "other"
      ingest_status: "queued" | "processing" | "done" | "dlq"
      invite_status: "pending" | "accepted" | "expired"
      medication_event_type:
        | "prescribed"
        | "filled"
        | "dose_logged"
        | "refill_requested"
        | "refill_fulfilled"
        | "stopped"
      message_status: "pending" | "sent" | "failed" | "cancelled"
      policy_type: "health" | "dental" | "vision" | "life" | "disability"
      practice_role:
        | "super_admin"
        | "practice_admin"
        | "billing_ops"
        | "provider"
        | "front_desk"
        | "read_only"
      practice_type: "medical" | "dental" | "vision" | "hospital" | "specialty"
      prescription_status: "active" | "paused" | "completed" | "expired"
      user_role: "employee" | "provider" | "admin"
      user_type: "patient" | "business"
    }
    CompositeTypes: {
      geometry_dump: {
        path: number[] | null
        geom: unknown
      }
      valid_detail: {
        valid: boolean | null
        reason: string | null
        location: unknown
      }
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      analysis_status: ["pending", "success", "error"],
      app_role: [
        "business_admin",
        "business_staff",
        "user",
        "admin",
        "practice_owner",
        "front_desk",
        "clinical_staff",
        "billing_finance",
        "marketing_manager",
        "support_staff",
        "super_admin",
        "support_admin",
        "analytics_admin",
        "billing_admin",
      ],
      claim_status: ["pending", "approved", "denied", "processing"],
      connection_status: ["pending", "connected", "failed"],
      consent_purpose: [
        "treatment",
        "payment",
        "operations",
        "research",
        "marketing",
        "insight",
        "prediction",
        "recommendation",
      ],
      coverage_type: ["medical", "dental", "vision", "rx", "other"],
      dental_subtype: [
        "general",
        "pediatric",
        "ortho",
        "endo",
        "oral_surgery",
        "perio",
        "other",
      ],
      ingest_status: ["queued", "processing", "done", "dlq"],
      invite_status: ["pending", "accepted", "expired"],
      medication_event_type: [
        "prescribed",
        "filled",
        "dose_logged",
        "refill_requested",
        "refill_fulfilled",
        "stopped",
      ],
      message_status: ["pending", "sent", "failed", "cancelled"],
      policy_type: ["health", "dental", "vision", "life", "disability"],
      practice_role: [
        "super_admin",
        "practice_admin",
        "billing_ops",
        "provider",
        "front_desk",
        "read_only",
      ],
      practice_type: ["medical", "dental", "vision", "hospital", "specialty"],
      prescription_status: ["active", "paused", "completed", "expired"],
      user_role: ["employee", "provider", "admin"],
      user_type: ["patient", "business"],
    },
  },
} as const
