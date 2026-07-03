import { supabase } from "../lib/supabase";

export async function getDashboardSummary() {

  const { data } = await supabase
    .from("transactions")
    .select("*");

  const pemasukan = data
    .filter(item => item.jenis === "Pemasukan")
    .reduce((a, b) => a + Number(b.nominal), 0);

  const pengeluaran = data
    .filter(item => item.jenis === "Pengeluaran")
    .reduce((a, b) => a + Number(b.nominal), 0);

  return {
    pemasukan,
    pengeluaran,
    saldo: pemasukan - pengeluaran
  };
}