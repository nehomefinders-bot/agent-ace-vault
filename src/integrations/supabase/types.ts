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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      accounts: {
        Row: {
          archived: boolean
          code: string
          created_at: string
          description: string | null
          id: string
          kind: Database["public"]["Enums"]["account_kind"]
          name: string
          tax_line: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          code: string
          created_at?: string
          description?: string | null
          id?: string
          kind: Database["public"]["Enums"]["account_kind"]
          name: string
          tax_line?: string | null
          user_id: string
        }
        Update: {
          archived?: boolean
          code?: string
          created_at?: string
          description?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["account_kind"]
          name?: string
          tax_line?: string | null
          user_id?: string
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          last_used_at: string | null
          name: string
          revoked_at: string | null
          token_hash: string
          token_prefix: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          last_used_at?: string | null
          name: string
          revoked_at?: string | null
          token_hash: string
          token_prefix: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          last_used_at?: string | null
          name?: string
          revoked_at?: string | null
          token_hash?: string
          token_prefix?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_folders: {
        Row: {
          created_at: string
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          session_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_sessions: {
        Row: {
          created_at: string
          folder_id: string | null
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          folder_id?: string | null
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          folder_id?: string | null
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_sessions_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "chat_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      client_sms_messages: {
        Row: {
          body: string
          client_id: string
          created_at: string
          direction: string
          id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          client_id: string
          created_at?: string
          direction?: string
          id?: string
          status?: string
          user_id: string
        }
        Update: {
          body?: string
          client_id?: string
          created_at?: string
          direction?: string
          id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_sms_messages_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          address: string | null
          budget_max: number | null
          budget_min: number | null
          city: string | null
          client_type: string | null
          company: string | null
          country: string | null
          created_at: string
          deal_id: string | null
          email: string | null
          ghl_contact_id: string | null
          id: string
          last_synced_at: string | null
          locality: string | null
          name: string
          notes: string | null
          phone: string | null
          postal_code: string | null
          pre_approved: boolean | null
          source: string
          state: string | null
          tags: string[] | null
          timeline: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          budget_max?: number | null
          budget_min?: number | null
          city?: string | null
          client_type?: string | null
          company?: string | null
          country?: string | null
          created_at?: string
          deal_id?: string | null
          email?: string | null
          ghl_contact_id?: string | null
          id?: string
          last_synced_at?: string | null
          locality?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          postal_code?: string | null
          pre_approved?: boolean | null
          source?: string
          state?: string | null
          tags?: string[] | null
          timeline?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          budget_max?: number | null
          budget_min?: number | null
          city?: string | null
          client_type?: string | null
          company?: string | null
          country?: string | null
          created_at?: string
          deal_id?: string | null
          email?: string | null
          ghl_contact_id?: string | null
          id?: string
          last_synced_at?: string | null
          locality?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          postal_code?: string | null
          pre_approved?: boolean | null
          source?: string
          state?: string | null
          tags?: string[] | null
          timeline?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "clients_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
        ]
      }
      deals: {
        Row: {
          address: string
          agent_name: string | null
          agent_split_pct: number
          brokerage_split_pct: number
          client_email: string | null
          client_name: string | null
          client_phone: string | null
          close_date: string | null
          created_at: string
          gross_commission: number
          id: string
          notes: string | null
          referral_pct: number
          referral_to: string | null
          sale_price: number
          side: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          agent_name?: string | null
          agent_split_pct?: number
          brokerage_split_pct?: number
          client_email?: string | null
          client_name?: string | null
          client_phone?: string | null
          close_date?: string | null
          created_at?: string
          gross_commission?: number
          id?: string
          notes?: string | null
          referral_pct?: number
          referral_to?: string | null
          sale_price?: number
          side?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          agent_name?: string | null
          agent_split_pct?: number
          brokerage_split_pct?: number
          client_email?: string | null
          client_name?: string | null
          client_phone?: string | null
          close_date?: string | null
          created_at?: string
          gross_commission?: number
          id?: string
          notes?: string | null
          referral_pct?: number
          referral_to?: string | null
          sale_price?: number
          side?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          created_at: string
          deal_id: string | null
          file_path: string
          folder: string
          id: string
          labels: string[]
          library_scope: string
          mime_type: string | null
          name: string
          signed_at: string | null
          size_bytes: number | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deal_id?: string | null
          file_path: string
          folder?: string
          id?: string
          labels?: string[]
          library_scope?: string
          mime_type?: string | null
          name: string
          signed_at?: string | null
          size_bytes?: number | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deal_id?: string | null
          file_path?: string
          folder?: string
          id?: string
          labels?: string[]
          library_scope?: string
          mime_type?: string | null
          name?: string
          signed_at?: string | null
          size_bytes?: number | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          date: string
          deal_id: string | null
          id: string
          notes: string | null
          receipt_path: string | null
          transaction_id: string | null
          updated_at: string
          user_id: string
          vendor: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          date?: string
          deal_id?: string | null
          id?: string
          notes?: string | null
          receipt_path?: string | null
          transaction_id?: string | null
          updated_at?: string
          user_id: string
          vendor: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          date?: string
          deal_id?: string | null
          id?: string
          notes?: string | null
          receipt_path?: string | null
          transaction_id?: string | null
          updated_at?: string
          user_id?: string
          vendor?: string
        }
        Relationships: []
      }
      google_calendar_tokens: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string
          google_email: string | null
          refresh_token: string
          scope: string
          token_type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at: string
          google_email?: string | null
          refresh_token: string
          scope: string
          token_type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string
          google_email?: string | null
          refresh_token?: string
          scope?: string
          token_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      integration_settings: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          enabled: boolean
          id: string
          last_full_sync_at: string | null
          location_id: string | null
          provider: string
          updated_at: string
          user_id: string
          webhook_secret: string | null
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          enabled?: boolean
          id?: string
          last_full_sync_at?: string | null
          location_id?: string | null
          provider: string
          updated_at?: string
          user_id: string
          webhook_secret?: string | null
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          enabled?: boolean
          id?: string
          last_full_sync_at?: string | null
          location_id?: string | null
          provider?: string
          updated_at?: string
          user_id?: string
          webhook_secret?: string | null
        }
        Relationships: []
      }
      integration_sync_log: {
        Row: {
          created_at: string
          direction: string
          entity_id: string | null
          entity_type: string
          error: string | null
          id: string
          payload: Json | null
          provider: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          direction: string
          entity_id?: string | null
          entity_type: string
          error?: string | null
          id?: string
          payload?: Json | null
          provider: string
          status: string
          user_id: string
        }
        Update: {
          created_at?: string
          direction?: string
          entity_id?: string | null
          entity_type?: string
          error?: string | null
          id?: string
          payload?: Json | null
          provider?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      listing_documents: {
        Row: {
          created_at: string
          id: string
          listing_id: string
          mime_type: string | null
          name: string
          path: string
          size: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          listing_id: string
          mime_type?: string | null
          name: string
          path: string
          size?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          listing_id?: string
          mime_type?: string | null
          name?: string
          path?: string
          size?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "listing_documents_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
        ]
      }
      listings: {
        Row: {
          address: string
          agent_brokerage: string | null
          agent_email: string | null
          agent_name: string | null
          agent_phone: string | null
          agent_split_pct: number
          baths: number | null
          beds: number | null
          brokerage_split_pct: number
          client_name: string | null
          close_date: string | null
          closing_date: string | null
          created_at: string
          deal_id: string | null
          deal_side: string | null
          description: string | null
          gross_commission: number
          id: string
          image_paths: string[]
          list_price: number
          lot_size: string | null
          mls_number: string | null
          notes: string | null
          parking_spaces: number | null
          property_type: string | null
          referral_pct: number
          referral_to: string | null
          seller_email: string | null
          seller_name: string | null
          seller_new_address: string | null
          seller_phone: string | null
          sqft: number | null
          status: string
          updated_at: string
          user_id: string
          year_built: number | null
        }
        ComputedFields: never
        Insert: {
          address: string
          agent_brokerage?: string | null
          agent_email?: string | null
          agent_name?: string | null
          agent_phone?: string | null
          agent_split_pct?: number
          baths?: number | null
          beds?: number | null
          brokerage_split_pct?: number
          client_name?: string | null
          close_date?: string | null
          closing_date?: string | null
          created_at?: string
          deal_id?: string | null
          deal_side?: string | null
          description?: string | null
          gross_commission?: number
          id?: string
          image_paths?: string[]
          list_price?: number
          lot_size?: string | null
          mls_number?: string | null
          notes?: string | null
          parking_spaces?: number | null
          property_type?: string | null
          referral_pct?: number
          referral_to?: string | null
          seller_email?: string | null
          seller_name?: string | null
          seller_new_address?: string | null
          seller_phone?: string | null
          sqft?: number | null
          status?: string
          updated_at?: string
          user_id: string
          year_built?: number | null
        }
        Update: {
          address?: string
          agent_brokerage?: string | null
          agent_email?: string | null
          agent_name?: string | null
          agent_phone?: string | null
          agent_split_pct?: number
          baths?: number | null
          beds?: number | null
          brokerage_split_pct?: number
          client_name?: string | null
          close_date?: string | null
          closing_date?: string | null
          created_at?: string
          deal_id?: string | null
          deal_side?: string | null
          description?: string | null
          gross_commission?: number
          id?: string
          image_paths?: string[]
          list_price?: number
          lot_size?: string | null
          mls_number?: string | null
          notes?: string | null
          parking_spaces?: number | null
          property_type?: string | null
          referral_pct?: number
          referral_to?: string | null
          seller_email?: string | null
          seller_name?: string | null
          seller_new_address?: string | null
          seller_phone?: string | null
          sqft?: number | null
          status?: string
          updated_at?: string
          user_id?: string
          year_built?: number | null
        }
        Relationships: []
      }
      mileage_trips: {
        Row: {
          created_at: string
          date: string
          ended_at: string | null
          from_address: string | null
          id: string
          miles: number
          mode: Database["public"]["Enums"]["mileage_mode"]
          purpose: string | null
          started_at: string | null
          to_address: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string
          ended_at?: string | null
          from_address?: string | null
          id?: string
          miles: number
          mode?: Database["public"]["Enums"]["mileage_mode"]
          purpose?: string | null
          started_at?: string | null
          to_address?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          ended_at?: string | null
          from_address?: string | null
          id?: string
          miles?: number
          mode?: Database["public"]["Enums"]["mileage_mode"]
          purpose?: string | null
          started_at?: string | null
          to_address?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          agency_name: string | null
          avatar_url: string | null
          contact_email: string | null
          cover_url: string | null
          created_at: string
          display_name: string | null
          id: string
          phone: string | null
          plan: string | null
          starting_odometer: number | null
          subscription_status: string
          trial_end_date: string | null
          trial_start_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_name?: string | null
          avatar_url?: string | null
          contact_email?: string | null
          cover_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          phone?: string | null
          plan?: string | null
          starting_odometer?: number | null
          subscription_status?: string
          trial_end_date?: string | null
          trial_start_date?: string | null
          updated_at?: string
        }
        Update: {
          agency_name?: string | null
          avatar_url?: string | null
          contact_email?: string | null
          cover_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          phone?: string | null
          plan?: string | null
          starting_odometer?: number | null
          subscription_status?: string
          trial_end_date?: string | null
          trial_start_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      receipts: {
        Row: {
          created_at: string
          id: string
          image_path: string
          notes: string | null
          raw_ai: Json | null
          receipt_date: string | null
          status: string
          subtotal: number | null
          suggested_category: string | null
          tax: number | null
          total: number | null
          transaction_id: string | null
          updated_at: string
          user_id: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_path: string
          notes?: string | null
          raw_ai?: Json | null
          receipt_date?: string | null
          status?: string
          subtotal?: number | null
          suggested_category?: string | null
          tax?: number | null
          total?: number | null
          transaction_id?: string | null
          updated_at?: string
          user_id: string
          vendor?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          image_path?: string
          notes?: string | null
          raw_ai?: Json | null
          receipt_date?: string | null
          status?: string
          subtotal?: number | null
          suggested_category?: string | null
          tax?: number | null
          total?: number | null
          transaction_id?: string | null
          updated_at?: string
          user_id?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "receipts_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      refund_requests: {
        Row: {
          created_at: string
          details: string | null
          id: string
          reason: string
          status: string
          user_email: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: string | null
          id?: string
          reason: string
          status?: string
          user_email: string
          user_id: string
        }
        Update: {
          created_at?: string
          details?: string | null
          id?: string
          reason?: string
          status?: string
          user_email?: string
          user_id?: string
        }
        Relationships: []
      }
      signature_coordinates: {
        Row: {
          created_at: string
          document_id: string
          height: number
          id: string
          page_number: number
          pos_x: number
          pos_y: number
          signature_path: string
          user_id: string
          width: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_id: string
          height?: number
          id?: string
          page_number?: number
          pos_x: number
          pos_y: number
          signature_path: string
          user_id: string
          width?: number
        }
        Update: {
          created_at?: string
          document_id?: string
          height?: number
          id?: string
          page_number?: number
          pos_x?: number
          pos_y?: number
          signature_path?: string
          user_id?: string
          width?: number
        }
        Relationships: [
          {
            foreignKeyName: "signature_coordinates_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          cancel_at: string | null
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at?: string | null
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at?: string | null
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          completed_at: string | null
          created_at: string
          description: string | null
          due_at: string | null
          due_date: string | null
          google_calendar_id: string | null
          google_event_etag: string | null
          google_event_id: string | null
          google_event_synced_at: string | null
          google_event_updated_at: string | null
          id: string
          priority: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          due_date?: string | null
          google_calendar_id?: string | null
          google_event_etag?: string | null
          google_event_id?: string | null
          google_event_synced_at?: string | null
          google_event_updated_at?: string | null
          id?: string
          priority?: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_at?: string | null
          due_date?: string | null
          google_calendar_id?: string | null
          google_event_etag?: string | null
          google_event_id?: string | null
          google_event_synced_at?: string | null
          google_event_updated_at?: string | null
          id?: string
          priority?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          cleared: boolean
          created_at: string
          credit_account_id: string
          date: string
          debit_account_id: string
          id: string
          memo: string
          reference: string | null
          tags: string[] | null
          user_id: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          cleared?: boolean
          created_at?: string
          credit_account_id: string
          date?: string
          debit_account_id: string
          id?: string
          memo: string
          reference?: string | null
          tags?: string[] | null
          user_id: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          cleared?: boolean
          created_at?: string
          credit_account_id?: string
          date?: string
          debit_account_id?: string
          id?: string
          memo?: string
          reference?: string | null
          tags?: string[] | null
          user_id?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transactions_credit_account_id_fkey"
            columns: ["credit_account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_debit_account_id_fkey"
            columns: ["debit_account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      clear_test_subscription: {
        Args: { environment?: string }
        Returns: undefined
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      seed_default_accounts: { Args: { _user_id: string }; Returns: undefined }
      seed_test_subscription: {
        Args: { environment?: string }
        Returns: {
          cancel_at: string | null
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "subscriptions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      signup_trial_duration: { Args: { signup_email: string }; Returns: string }
    }
    Enums: {
      account_kind: "Income" | "Expense" | "Asset" | "Liability" | "Equity"
      mileage_mode: "live" | "address" | "manual"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      account_kind: ["Income", "Expense", "Asset", "Liability", "Equity"],
      mileage_mode: ["live", "address", "manual"],
    },
  },
} as const
