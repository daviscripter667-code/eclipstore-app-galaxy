import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Meter } from "@/components/native";
import { Text } from "@/components/ui/Text";
import { catalog, type StoreItem } from "@/lib/catalog";
import { fileNameFromUrl, formatBytes, isZipName } from "@/lib/files";
import { readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";
import { type InstallState, useInstalls } from "@/lib/useInstalls";

const HERO = 300;

export default function StoreScreen() {
  const insets = useSafeAreaInsets();
  const c = useThemeColors();
  const installs = useInstalls();

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 48 }}>
        <View style={{ height: HERO + insets.top }}>
          <Image
            source={require("../assets/eclipse.jpg")}
            contentFit="cover"
            contentPosition="right top"
            transition={200}
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
            accessibilityLabel="Um eclipse total do sol"
          />
          <LinearGradient
            colors={["transparent", c.background]}
            style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 140 }}
          />
          <View style={[readable, { flex: 1, paddingTop: insets.top + 16, justifyContent: "space-between" }]} className="px-margin">
            <Text className="text-[15px] font-semibold tracking-wide text-foreground" accessibilityRole="header">
              eclip<Text className="text-[15px] font-semibold tracking-wide text-primary">Store</Text>
            </Text>
            <View>
              <Text className="text-[34px] font-bold leading-[40px] tracking-tight text-foreground">Apps e jogos</Text>
              <Text className="mt-inline text-[15px] text-muted-foreground">
                {catalog.length === 1 ? "1 título disponível" : `${catalog.length} títulos disponíveis`}
              </Text>
            </View>
          </View>
        </View>

        <View style={readable} className="mt-group px-margin">
          {catalog.map((item, i) => (
            <View key={item.id}>
              {i > 0 ? <View className="my-inset ml-[76px] h-hairline bg-border" /> : null}
              <StoreRow
                item={item}
                state={installs.stateOf(item.id)}
                onStart={() => installs.start(item)}
                onCancel={() => installs.cancel(item)}
                onRemove={() => installs.remove(item)}
              />
            </View>
          ))}
          <Text className="mt-pause text-[13px] text-muted-foreground">Novos apps e jogos aparecem aqui quando chegarem.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

function StoreRow({
  item,
  state,
  onStart,
  onCancel,
  onRemove,
}: {
  item: StoreItem;
  state: InstallState;
  onStart: () => void;
  onCancel: () => void;
  onRemove: () => void;
}) {
  const c = useThemeColors();
  const fileName = fileNameFromUrl(item.url);

  return (
    <View>
      <View className="flex-row items-center gap-inset">
        <View
          className="h-[60px] w-[60px] items-center justify-center rounded-control bg-card"
          style={{ borderWidth: 1, borderColor: c.border }}
        >
          <SymbolView
            {...symbolProps(item.kind === "Jogo" ? "gamecontroller.fill" : "sparkles")}
            size={28}
            tintColor={c.primary}
          />
        </View>
        <View className="flex-1">
          <Text className="text-[17px] font-semibold text-foreground" numberOfLines={1}>
            {item.name}
          </Text>
          <Text className="text-[13px] text-muted-foreground" numberOfLines={2}>
            {item.kind} · {item.blurb}
          </Text>
        </View>
        {state.status === "idle" ? <Pill label="Baixar" onPress={onStart} filled /> : null}
        {state.status === "working" ? <Pill label="Cancelar" onPress={onCancel} /> : null}
        {state.status === "error" ? <Pill label="Tentar de novo" onPress={onStart} filled /> : null}
        {state.status === "done" ? <Pill label="Remover" onPress={onRemove} /> : null}
      </View>

      {state.status === "working" ? (
        <View className="mt-inset">
          <ProgressLine state={state} />
        </View>
      ) : null}

      {state.status === "error" ? (
        <Text className="mt-item text-[15px] text-destructive">
          {state.reason === "empty"
            ? `O link respondeu, mas o arquivo ${fileName} veio vazio (0 bytes). Envie o arquivo de novo e tente outra vez.`
            : "Não foi possível baixar agora. Confira a internet e tente de novo."}
        </Text>
      ) : null}

      {state.status === "done" ? (
        <View className="mt-inset rounded-card bg-card p-inset" style={{ borderWidth: 1, borderColor: c.border }}>
          <View className="flex-row items-center gap-stack">
            <SymbolView {...symbolProps("checkmark.circle.fill")} size={20} tintColor={c.primary} />
            <Text className="flex-1 text-[15px] font-semibold text-foreground">
              {state.result.extracted ? "Baixado e extraído" : "Baixado"}
            </Text>
          </View>
          {state.result.files.slice(0, 6).map((file) => (
            <View key={file.name} className="mt-stack flex-row gap-item">
              <Text className="flex-1 text-[13px] text-muted-foreground" numberOfLines={1}>
                {file.name}
              </Text>
              <Text className="text-[13px] text-muted-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                {formatBytes(file.size)}
              </Text>
            </View>
          ))}
          {state.result.files.length > 6 ? (
            <Text className="mt-stack text-[13px] text-muted-foreground">e mais {state.result.files.length - 6} arquivos</Text>
          ) : null}
        </View>
      ) : null}

      {state.status === "idle" && isZipName(fileName) ? (
        <Text className="mt-item text-[13px] text-muted-foreground">Vem em .zip e é extraído sozinho depois de baixar.</Text>
      ) : null}
    </View>
  );
}

function ProgressLine({ state }: { state: Extract<InstallState, { status: "working" }> }) {
  const p = state.progress;
  if (p.phase === "extract") {
    return <Meter label="Extraindo" value={p.done} max={p.total} valueText={`${p.done} de ${p.total}`} kind="capacity" />;
  }
  const known = p.total !== null;
  return (
    <Meter
      label="Baixando"
      value={known ? p.received : 0}
      max={known ? (p.total as number) : 1}
      valueText={
        known
          ? `${Math.round((p.received / (p.total as number)) * 100)}% · ${formatBytes(p.received)} de ${formatBytes(p.total as number)}`
          : p.received > 0
            ? formatBytes(p.received)
            : "Começando…"
      }
      kind="capacity"
    />
  );
}

function Pill({ label, onPress, filled }: { label: string; onPress: () => void; filled?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={
        filled
          ? "min-h-[44px] min-w-[84px] items-center justify-center rounded-full bg-primary px-inset active:opacity-80"
          : "min-h-[44px] min-w-[84px] items-center justify-center rounded-full bg-secondary px-inset active:opacity-80"
      }
    >
      <Text className={filled ? "text-[15px] font-bold text-primary-foreground" : "text-[15px] font-semibold text-foreground"}>
        {label}
      </Text>
    </Pressable>
  );
}
