// supabase/functions/create-profile/index.ts
// Purpose: Automatically create a Profile and assign the default 'User' role 
// after a new user registers in Supabase Auth.

import { serve } from "https://deno.land/std@0.192.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4';

// The static UUID for the 'User' role, previously provided:
const DEFAULT_USER_ROLE_ID = "c1e95deb-5e76-41bc-ac9f-fbcc45d2f56f";

serve(async (req) => {
  try {
    const payload = await req.json();
    const { user } = payload;
    
    // Safety check for user object presence
    if (!user || !user.id || !user.email) {
       return new Response("Invalid user payload", { status: 400 });
    }
    
    const { id: user_id, email } = user; 

    // Get environment variables for the Admin Client
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    // 1. Initialize Admin Supabase Client (Service Role Key is mandatory here)
    const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // --- A. Insert into Profiles Table ---
    const { error: profileError } = await supabaseAdmin
      .from("profiles")
      .insert({
        id: user_id, // Links directly to auth.users.id
        email: email,
        profile_status: "pending", // Your custom status
      });

    if (profileError) {
      console.error("❌ Failed to create profile:", profileError);
      return new Response(JSON.stringify({ error: 'Failed to create profile' }), { status: 500 });
    }

    // --- B. Insert into user_role_assignments Table (Default 'User' Role) ---
    const { error: roleError } = await supabaseAdmin
      .from("user_role_assignments")
      .insert({
        user_id: user_id,
        role_id: DEFAULT_USER_ROLE_ID,
      });

    if (roleError) {
      console.error("❌ Failed to assign user role:", roleError);
      return new Response(JSON.stringify({ error: 'Failed to assign role' }), { status: 500 });
    }

    console.log(`✅ Account initialized for ${email}: Profile and default role assigned.`);
    return new Response(JSON.stringify({ message: "Account initialized" }), { status: 200 });

  } catch (error) {
    console.error("💥 Unexpected error in init hook:", error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
});