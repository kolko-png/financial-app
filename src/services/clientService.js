import { supabase } from "../lib/supabase";

export async function getClients() {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function addClient(client) {
  const { data, error } = await supabase
    .from("clients")
    .insert([client])
    .select();

  if (error) throw error;

  return data;
}

export async function updateClient(id, client) {
  const { data, error } = await supabase
    .from("clients")
    .update(client)
    .eq("id", id)
    .select();

  if (error) throw error;

  return data;
}

export async function deleteClient(id) {
  const { error } = await supabase
    .from("clients")
    .delete()
    .eq("id", id);

  if (error) throw error;
}