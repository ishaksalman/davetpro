import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { NotificationPrefs } from "@/lib/database.types";
import { toTurkishError } from "@/lib/errors";
import { supabase } from "../supabase";
import { unwrap } from "./query-error";

export type PrefValues = Pick<NotificationPrefs, "odeme" | "program" | "talep" | "takip" | "morning_hour" | "evening_hour">;

/** Satır yoksa sunucu bu değerlerle davranıyor (0050 notification_candidates). */
export const DEFAULT_PREFS: PrefValues = {
  odeme: true, program: true, talep: true, takip: true, morning_hour: 8, evening_hour: 20,
};

const KEY = ["notification-prefs"] as const;

export function useNotificationPrefs() {
  return useQuery({
    queryKey: KEY,
    queryFn: async (): Promise<PrefValues> => {
      const row = unwrap(
        await supabase
          .from("notification_prefs")
          .select("odeme, program, talep, takip, morning_hour, evening_hour")
          .maybeSingle<PrefValues>(),
      );
      return row ?? DEFAULT_PREFS;
    },
  });
}

/**
 * Tek alanı değiştirir. Ekran anında güncellenir; kayıt başarısızsa eski
 * değere döner ve hata mesajı döndürülür.
 */
export function useSaveNotificationPrefs(userId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (patch: Partial<PrefValues>): Promise<{ ok: true } | { ok: false; error: string }> => {
      const current = qc.getQueryData<PrefValues>(KEY) ?? DEFAULT_PREFS;
      const next = { ...current, ...patch };
      qc.setQueryData(KEY, next);
      const { error } = await supabase
        .from("notification_prefs")
        .upsert({ user_id: userId, ...next }, { onConflict: "user_id" });
      if (error) {
        qc.setQueryData(KEY, current);
        return { ok: false, error: toTurkishError(error) };
      }
      return { ok: true };
    },
  });
}
