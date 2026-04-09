import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://ajjdvfidfneilocthfak.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFqamR2ZmlkZm5laWxvY3RoZmFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU3MTAzMTQsImV4cCI6MjA5MTI4NjMxNH0.xOLsKsVjo_Rr0bHctjXPnmyhqgvN3RLJD7n6_IqT_DU",
);

export default supabase;
