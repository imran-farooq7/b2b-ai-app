// types/supabase.ts
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          avatar_url: string | null;
          role: string;
          company_name: string | null;
          company_size: string | null;
          industry: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name?: string | null;
          avatar_url?: string | null;
          role?: string;
          company_name?: string | null;
          company_size?: string | null;
          industry?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string | null;
          avatar_url?: string | null;
          role?: string;
          company_name?: string | null;
          company_size?: string | null;
          industry?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      briefs: {
        Row: {
          id: string;
          title: string;
          description: string;
          category: string;
          subcategory: string | null;
          quantity: number;
          budget_min: number;
          budget_max: number;
          deadline: string;
          status: string;
          ai_generated: boolean;
          requirements: Json | null;
          files: string[];
          brand_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          category: string;
          subcategory?: string | null;
          quantity: number;
          budget_min: number;
          budget_max: number;
          deadline: string;
          status?: string;
          ai_generated?: boolean;
          requirements?: Json | null;
          files?: string[];
          brand_id: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          category?: string;
          subcategory?: string | null;
          quantity?: number;
          budget_min?: number;
          budget_max?: number;
          deadline?: string;
          status?: string;
          ai_generated?: boolean;
          requirements?: Json | null;
          files?: string[];
          brand_id?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      // ... other tables
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      user_role: "BRAND" | "MANUFACTURER" | "ADMIN";
      brief_status:
        | "DRAFT"
        | "PUBLISHED"
        | "MATCHED"
        | "IN_PROGRESS"
        | "COMPLETED"
        | "CANCELLED";
      proposal_status:
        | "PENDING"
        | "ACCEPTED"
        | "REJECTED"
        | "COUNTERED"
        | "WITHDRAWN";
    };
  };
}
