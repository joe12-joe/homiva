import { ref } from "vue";
import { supabase, isSupabaseConfigured } from "./supabase.js";

const user = ref(null);

function setUser(session) {
  user.value = session && session.user ? session.user : null;
}

async function loadSession() {
  if (!isSupabaseConfigured()) return;
  const { data } = await supabase.auth.getSession();
  setUser(data.session);
}

function attachListener() {
  if (!isSupabaseConfigured()) return;
  supabase.auth.onAuthStateChange((_event, session) => {
    setUser(session);
  });
}

loadSession();
attachListener();

async function signIn(email, password) {
  if (!isSupabaseConfigured()) return { error: { message: "Supabase is not configured" } };
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return { error };
}

async function signUp(email, password) {
  if (!isSupabaseConfigured()) return { error: { message: "Supabase is not configured" } };
  const { error } = await supabase.auth.signUp({ email, password });
  return { error };
}

async function signOut() {
  if (!isSupabaseConfigured()) return;
  await supabase.auth.signOut();
}

export function useAuth() {
  return { user, signIn, signUp, signOut };
}
