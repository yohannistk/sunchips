"use server";
import { signInSchema, SignInFormData } from "@/schemas/auth";
import { AuthActionReturnType } from "@/types";
import { createClient } from "@/utils/supabase";

export const signInAction = async (
  formData: SignInFormData
): Promise<AuthActionReturnType> => {
  const validatedFields = signInSchema.safeParse({
    email: formData.email,
    password: formData.password,
  });

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }
  const supabase = await createClient();
  const { email, password } = validatedFields.data;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  return { success: "Login successful!" };
};

export async function logoutUser() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}
