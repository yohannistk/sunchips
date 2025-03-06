
import { createClient } from "@/utils/supabase";

export async function getUserData() {
  const supabase = await createClient();
  
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email!,
    name: user.email?.split('.')[0]!,
  };
}