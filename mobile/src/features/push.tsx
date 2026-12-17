import { useEffect, useRef, useState } from "react";
import { View } from "react-native";
import { router, type Href } from "expo-router";
import * as Notifications from "expo-notifications";
import { useSessionContext } from "~/lib/auth/session";
import {
  getPushStatus, markPushPromptShown, notificationUrl, registerForPush, wasPushPromptShown,
} from "~/lib/push";
import { Button } from "~/ui/Button";
import { Icon } from "~/ui/Icon";
import { BottomSheet } from "~/ui/Sheet";
import { Text } from "~/ui/Text";

/**
 * Oturum açıkken çalışan bildirim köprüsü:
 *  - izin varsa token'ı sessizce sunucuya kaydeder (token değişebilir),
 *  - bildirime dokunulunca içindeki ekranı açar (uygulama kapalıyken de).
 */
export function PushBridge() {
  useEffect(() => {
    registerForPush({ ask: false }).catch(() => {
      // Ağ yoksa bir sonraki açılışta yeniden denenir; kullanıcıya hata göstermeye değmez.
    });
  }, []);

  const response = Notifications.useLastNotificationResponse();
  const handled = useRef<string | null>(null);
  useEffect(() => {
    if (!response || response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    const id = response.notification.request.identifier;
    if (handled.current === id) return;
    handled.current = id;
    const url = notificationUrl(response.notification);
    Notifications.clearLastNotificationResponse();
    if (url) router.push(url as Href);
  }, [response]);

  return null;
}

/**
 * İzin ön ekranı: sistem penceresinden önce, ne işe yarayacağı anlatılarak
 * bir kez sorulur. "Şimdi değil" her zaman var; sonradan Ayarlar › Bildirimler.
 */
export function PushPrompt() {
  const { canFinance } = useSessionContext();
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    // Açılış animasyonu ve ilk ekran otursun diye kısa gecikme.
    const t = setTimeout(async () => {
      if (await wasPushPromptShown()) return;
      if ((await getPushStatus()) !== "undetermined") return;
      if (alive) setVisible(true);
    }, 1500);
    return () => { alive = false; clearTimeout(t); };
  }, []);

  const close = () => {
    markPushPromptShown();
    setVisible(false);
  };
  const enable = async () => {
    setBusy(true);
    try { await registerForPush({ ask: true }); } catch { /* izin verildiyse bir sonraki açılışta kaydolur */ }
    setBusy(false);
    close();
  };

  return (
    <BottomSheet
      visible={visible}
      onClose={close}
      footer={
        <View style={{ gap: 8 }}>
          <Button label="Bildirimleri aç" icon="bell" onPress={enable} loading={busy} />
          <Button label="Şimdi değil" variant="ghost" onPress={close} disabled={busy} />
        </View>
      }
    >
      <View style={{ alignItems: "center", gap: 12, paddingVertical: 8 }}>
        <Icon name="bell" size={32} />
        <Text variant="title2" align="center">
          {canFinance ? "Hiçbir vadeyi kaçırma" : "Programı kaçırma"}
        </Text>
        <Text variant="body" color="textSecondary" align="center">
          {canFinance
            ? "Vade günü, yeni talep ve ertesi günün programı için haber verelim. Pazarlama bildirimi göndermeyiz."
            : "Günün programı, ertesi gün ve yeni talepler için haber verelim. Pazarlama bildirimi göndermeyiz."}
        </Text>
      </View>
    </BottomSheet>
  );
}
