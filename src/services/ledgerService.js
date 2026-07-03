import { supabase } from "../lib/supabase";

export async function getLedger() {
  const { data, error } = await supabase
    .from("ledger")
    .select("*")
    .order("tanggal", { ascending: false });

  if (error) throw error;

  return data;
}

export async function addLedger(entry) {
  const { data, error } = await supabase
    .from("ledger")
    .insert([entry])
    .select();

  if (error) throw error;

  return data;
}