import { useState } from "react";
import { Linking, View } from "react-native";
import { useAppSession, useSessionContext } from "~/lib/auth/session";
import { useNotificationPrefs, useSaveNotificationPrefs, type PrefValues } from "~/lib/data/notifications";
import { errorMessage } from "~/lib/data/query-error";
import { registerForPush, usePushStatus } from "~/lib/push";
import { Button } from "~/ui/Button";
import { Banner, ErrorState, RowSkeleton, useToast } from "~/ui/Feedback";
import { Switch } from "~/ui/Inputs";
import { ListGroup, ListRow, SectionHeader } from "~/ui/List";
import { SelectField, type Option } from "~/ui/Pickers";
import { InlineHeader, Screen, ScrollScreen } from "~/ui/Screen";
import { Text } from "~/ui/Text";

const hours = (from: number, to: number): Option[] =>
  Array.from({ length: to - from + 1 }, (_, i) => {
    const h = from + i;
    return { value: String(h), label: `${String(h).padStart(2, "0")}:00` };
  });
const MORNING = hours(6, 11);
const EVENING = hours(17, 22);

/**
 * Bildirim ayarları: telefonun izni, grup bazında aç/kapa ve sabah/akşam
 * saati. Tercih kullanıcıya özel (işletmedeki herkes kendi saatini seçer).
 */
export default function NotificationSettings() {
  const s = useAppSession();
  const { canFinance, vertical: v } = useSessionContext();
  const toast = useToast();
  const push = usePushStatus();
  const prefs = useNotificationPrefs();
  const save = useSaveNotificationPrefs(s.user.id);
  const [asking, setAsking] = useState(false);

  const fotograf = s.business.business_type === "fotografci";
  // Sözleşme hatırlatması finans görene, teslim fotoğrafçıya. İkisi de yoksa grup boş.
  const showTakip = canFinance || fotograf;

  const set = async (patch: Partial<PrefValues>) => {
    const r = await save.mutateAsync(patch);
    if (!r.ok) toast({ tone: "danger", message: r.error });
  };

  const enable = async () => {
    setAsking(true);
    try {
      const r = await registerForPush({ ask: true });
      if (r === "denied") toast({ tone: "info", message: "İzin verilmedi. Telefon ayarlarından açabilirsiniz." });
    } catch (e) {
      toast({ tone: "danger", message: errorMessage(e) });
    }
    await push.refresh();
    setAsking(false);
  };

  const row = (key: keyof PrefValues, title: string, subtitle: string, icon: Parameters<typeof ListRow>[0]["icon"]) => {
    const value = Boolean(prefs.data?.[key]);
    return (
      <ListRow
        icon={icon}
        title={title}
        subtitle={subtitle}
        right={<Switch value={value} label={title} onValueChange={(on) => set({ [key]: on })} />}
      />
    );
  };

  const off = push.status !== "granted";

  return (
    <Screen>
      <InlineHeader title="Bildirimler" />
      <ScrollScreen bottomPad={40} onRefresh={() => Promise.all([prefs.refetch(), push.refresh()])}>
        {push.status === "unsupported" ? (
          <Banner tone="info" title="Bu cihaz bildirim alamıyor" body="Bildirimler yalnızca gerçek telefonda, mağazadan yüklenen uygulamada çalışır." />
        ) : push.status === "denied" ? (
          <View style={{ gap: 12 }}>
            <Banner tone="warning" title="Bildirim izni kapalı" body="Hatırlatmaları almak için telefon ayarlarından DavetPro bildirimlerini açın." />
            <Button label="Telefon ayarlarını aç" variant="secondary" size="M" icon="settings" onPress={() => Linking.openSettings()} />
          </View>
        ) : push.status === "undetermined" ? (
          <View style={{ gap: 12 }}>
            <Banner tone="info" title="Bildirimler kapalı" body="Vade, program ve yeni talepler için hatırlatma almak üzere izin verin." />
            <Button label="Bildirimleri aç" icon="bell" size="M" onPress={enable} loading={asking} />
          </View>
        ) : null}

        {prefs.isError ? (
          <ErrorState message={errorMessage(prefs.error)} onRetry={() => prefs.refetch()} />
        ) : !prefs.data ? (
          <ListGroup><RowSkeleton /><RowSkeleton /><RowSkeleton /></ListGroup>
        ) : (
          <>
            <View style={{ gap: 8, opacity: off ? 0.6 : 1 }}>
              <SectionHeader title="Ne zaman haber verelim" />
              <ListGroup>
                {canFinance
                  ? row("odeme", "Ödemeler", "Vade 3 gün kala, vade günü ve gecikince; iş yaklaşırken açık bakiye", "wallet")
                  : null}
                {row("program", "Program", `Günün ve yarının programı, ${v.event.singular} 7 gün kala, pazartesi haftalık özet`, "calendar-days")}
                {row("talep", "Talepler", "Yeni talep, dünden kalan yanıtsız talep, süresi dolmak üzere olan opsiyon", "inbox")}
                {showTakip
                  ? row(
                      "takip",
                      fotograf ? (canFinance ? "Sözleşme ve teslim" : "Teslim") : "Sözleşme",
                      [
                        canFinance ? "3 gündür sözleşmesi hazırlanmayan rezervasyon" : null,
                        fotograf ? "teslim günü yaklaşınca ve gecikince" : null,
                      ].filter(Boolean).join("; "),
                      fotograf ? "images" : "file-text",
                    )
                  : null}
              </ListGroup>
            </View>

            <View style={{ gap: 8, opacity: off ? 0.6 : 1 }}>
              <SectionHeader title="Saatler" />
              <SelectField
                label="Sabah bildirimi"
                value={String(prefs.data.morning_hour)}
                options={MORNING}
                onChange={(h) => set({ morning_hour: Number(h) })}
              />
              <SelectField
                label="Akşam bildirimi (yarının programı)"
                value={String(prefs.data.evening_hour)}
                options={EVENING}
                onChange={(h) => set({ evening_hour: Number(h) })}
              />
              <Text variant="footnote" color="textSecondary">
                Yeni talep ve opsiyon bildirimleri gün içinde (08:00–22:00) hemen gelir; gece gelen talep sabah bildirilir. Pazarlama bildirimi göndermeyiz.
              </Text>
            </View>
          </>
        )}
      </ScrollScreen>
    </Screen>
  );
}
