import { supabase } from "../lib/supabase";

export async function getReport(startDate, endDate) {

  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .gte("tanggal", startDate)
    .lte("tanggal", endDate);

  if (error) throw error;

  return data;
}