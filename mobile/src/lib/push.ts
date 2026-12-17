import { useCallback, useEffect, useState } from "react";
import { AppState, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { supabase } from "./supabase";

/**
 * Push bildirimleri: izin, Expo push token'ı ve sunucuya kayıt.
 *
 * Kime ne gideceğine sunucu karar veriyor (0050 notification_candidates,
 * /api/cron/bildirimler). Cihaz yalnızca token'ını `register_push_device`
 * ile bildiriyor; çıkışta `unregister_push_device` ile siliyor.
 */

// Uygulama açıkken gelen bildirim de banner olarak görünsün.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export type PushStatus = "granted" | "denied" | "undetermined" | "unsupported";

const TOKEN_KEY = "push.token";
const ASKED_KEY = "push.asked.v1";

function projectId(): string | undefined {
  return Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
}

/** Simülatör, web ya da EAS projesi yoksa bildirim alınamaz. */
const supported = () => Platform.OS !== "web" && Device.isDevice && !!projectId();

export async function getPushStatus(): Promise<PushStatus> {
  if (!supported()) return "unsupported";
  const p = await Notifications.getPermissionsAsync();
  if (p.granted) return "granted";
  return p.canAskAgain ? "undetermined" : "denied";
}

/**
 * İzin varsa (ya da `ask` ile istenip verilirse) token'ı alıp sunucuya kaydeder.
 * Token değişebildiği için her açılışta sessizce çağrılır.
 */
export async function registerForPush({ ask }: { ask: boolean }): Promise<PushStatus> {
  if (!supported()) return "unsupported";
  let perm = await Notifications.getPermissionsAsync();
  if (!perm.granted && ask && perm.canAskAgain) perm = await Notifications.requestPermissionsAsync();
  if (!perm.granted) return perm.canAskAgain ? "undetermined" : "denied";

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Hatırlatmalar",
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const token = (await Notifications.getExpoPushTokenAsync({ projectId: projectId() })).data;
  const { error } = await supabase.rpc("register_push_device", {
    p_token: token,
    p_platform: Platform.OS === "ios" ? "ios" : "android",
  });
  if (error) throw error;
  await AsyncStorage.setItem(TOKEN_KEY, token).catch(() => {});
  return "granted";
}

/** Çıkıştan ÖNCE çağrılır (RPC oturum ister): bu telefon artık bildirim almaz. */
export async function unregisterPush(): Promise<void> {
  try {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    if (!token) return;
    await supabase.rpc("unregister_push_device", { p_token: token });
    await AsyncStorage.removeItem(TOKEN_KEY);
  } catch {
    // Silinemezse sunucu bir sonraki gönderimde "DeviceNotRegistered" almaz ama
    // token başka hesapla kaydedilince zaten el değiştirir; çıkış engellenmez.
  }
}

/** İzin ön ekranı bir kez gösterilir; "Şimdi değil" denirse Ayarlar'dan açılır. */
export async function wasPushPromptShown(): Promise<boolean> {
  try { return (await AsyncStorage.getItem(ASKED_KEY)) === "1"; } catch { return true; }
}
export async function markPushPromptShown(): Promise<void> {
  try { await AsyncStorage.setItem(ASKED_KEY, "1"); } catch { /* bir sonraki açılışta yeniden sorulur */ }
}

/** İzin durumu; uygulama öne gelince yenilenir (kullanıcı Ayarlar'dan açmış olabilir). */
export function usePushStatus(): { status: PushStatus | null; refresh: () => Promise<void> } {
  const [status, setStatus] = useState<PushStatus | null>(null);
  const refresh = useCallback(async () => {
    setStatus(await getPushStatus().catch(() => "unsupported" as const));
  }, []);
  useEffect(() => {
    refresh();
    const sub = AppState.addEventListener("change", (s) => { if (s === "active") refresh(); });
    return () => sub.remove();
  }, [refresh]);
  return { status, refresh };
}

/** Bildirimin taşıdığı uygulama içi yol ("/rezervasyon/<id>" gibi). */
export function notificationUrl(n: Notifications.Notification): string | null {
  const url = n.request.content.data?.url;
  return typeof url === "string" && url.startsWith("/") ? url : null;
}
