import { supabase } from "../lib/supabase";

export const registerCitizen = async (
  fullName: string,
  mobile: string,
  email: string,
  password: string
) => {
  return await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        mobile: mobile,
      },
    },
  });
};

export const loginCitizen = async (
  email: string,
  password: string
) => {
  return await supabase.auth.signInWithPassword({
    email,
    password,
  });
};

export const loginWithGoogle = async () => {
  return await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin,
    },
  });
};

export const resetPassword = async (email: string) => {
  return await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/login`,
  });
};

export const logoutCitizen = async () => {
  return await supabase.auth.signOut();
};

export const getCurrentCitizen = async () => {
  return await supabase.auth.getUser();
};