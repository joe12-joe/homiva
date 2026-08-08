import { ref } from "vue";
import { supabase, isSupabaseConfigured } from "./supabase.js";
import { useAuth } from "./auth.js";

const KEY = "homiva-bookings";
const open = ref(false);

const list = ref([]);
const { user } = useAuth();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    list.value = Array.isArray(raw) ? raw : [];
  } catch (e) {
    list.value = [];
  }
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.value.slice(0, 20)));
  } catch (e) {}
}

load();

async function addBooking(booking) {
  list.value.unshift({
    ...booking,
    id: Date.now(),
    createdAt: new Date().toISOString(),
    status: "Pending"
  });
  persist();

  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from("bookings").insert({
        user_id: user.value ? user.value.id : null,
        name: booking.name,
        phone: booking.phone,
        email: booking.email,
        address: booking.address,
        service: booking.service,
        date: booking.date,
        time: booking.time,
        notes: booking.notes,
        status: "Pending"
      });
    } catch (e) {
      console.error("Supabase booking insert failed:", e);
    }
  }
}

async function removeBooking(id) {
  list.value = list.value.filter((b) => b.id !== id);
  persist();

  if (isSupabaseConfigured() && supabase && user.value) {
    try {
      await supabase.from("bookings").delete().eq("id", id);
    } catch (e) {
      console.error("Supabase booking delete failed:", e);
    }
  }
}

async function refreshFromRemote() {
  if (!isSupabaseConfigured() || !supabase || !user.value) return;
  try {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      list.value = data.map((b) => ({
        id: b.id,
        service: b.service,
        date: b.date,
        time: b.time,
        address: b.address,
        name: b.name,
        phone: b.phone,
        email: b.email,
        notes: b.notes,
        createdAt: b.created_at,
        status: b.status,
        remote: true
      }));
    }
  } catch (e) {
    console.error("Supabase bookings fetch failed:", e);
  }
}

function openBookings() {
  load();
  if (isSupabaseConfigured() && supabase && user.value) refreshFromRemote();
  open.value = true;
}

function closeBookings() {
  open.value = false;
}

export function useBookings() {
  return {
    list,
    addBooking,
    removeBooking,
    open,
    openBookings,
    closeBookings,
    refreshFromRemote
  };
}
