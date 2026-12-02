import { Ionicons } from "@expo/vector-icons";
import { type ComponentRef, useRef } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PRIORITY, PRIORITY_ORDER } from "@/entities/todo";
import { colors, fonts, radius, shadows, space } from "@/lib/theme";

import { DUE_PRESETS } from "../model/const/due-presets";
import { useTodoComposer } from "../model/use-todo-composer";

export const TodoComposer = () => {
  const insets = useSafeAreaInsets();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const {
    isOpen,
    title,
    setTitle,
    priority,
    setPriority,
    duePreset,
    setDuePreset,
    isSubmitting,
    error,
    canSubmit,
    submit,
    close,
  } = useTodoComposer();

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      onRequestClose={close}
      onShow={() => inputRef.current?.focus()}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <Pressable
          style={styles.backdrop}
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel="Close"
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.align}
          pointerEvents="box-none"
        >
          <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, space.xl) }]}>
            <View style={styles.handle} />

            <View style={styles.header}>
              <Text style={styles.heading}>New task</Text>
              <Pressable
                onPress={close}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Close"
                style={({ pressed }) => [styles.close, pressed && styles.pressed]}
              >
                <Ionicons name="close" size={18} color={colors.ink} />
              </Pressable>
            </View>

            <TextInput
              ref={inputRef}
              value={title}
              onChangeText={setTitle}
              placeholder="What needs doing?"
              placeholderTextColor={colors.inkFaint}
              style={styles.input}
              maxLength={200}
              returnKeyType="done"
              onSubmitEditing={() => void submit()}
              editable={!isSubmitting}
            />

            <Text style={styles.label}>Priority</Text>
            <View style={styles.chipRow}>
              {PRIORITY_ORDER.map((key) => {
                const isActive = key === priority;
                const { label, color } = PRIORITY[key];

                return (
                  <Pressable
                    key={key}
                    onPress={() => setPriority(key)}
                    disabled={isSubmitting}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: isActive }}
                    style={({ pressed }) => [
                      styles.chip,
                      isActive ? { backgroundColor: color, borderColor: color } : styles.chipIdle,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                      {label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>Due date</Text>
            <View style={styles.chipRow}>
              {DUE_PRESETS.map((preset) => {
                const isActive = preset.days === duePreset;

                return (
                  <Pressable
                    key={preset.label}
                    onPress={() => setDuePreset(preset.days)}
                    disabled={isSubmitting}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: isActive }}
                    style={({ pressed }) => [
                      styles.chip,
                      styles.chipIdle,
                      isActive && styles.dueChipActive,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={[styles.chipText, isActive && styles.dueChipTextActive]}>
                      {preset.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable
              onPress={() => void submit()}
              disabled={!canSubmit}
              accessibilityRole="button"
              accessibilityState={{ disabled: !canSubmit, busy: isSubmitting }}
              style={({ pressed }) => [
                styles.submit,
                !canSubmit && styles.submitDisabled,
                pressed && canSubmit && styles.pressed,
              ]}
            >
              {isSubmitting ? (
                <ActivityIndicator color={colors.paper} />
              ) : (
                <Text style={styles.submitText}>Add task</Text>
              )}
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(17, 17, 17, 0.35)",
  },
  align: {
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: colors.paper,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: space.xl,
    paddingTop: space.sm,
    ...shadows.bar,
  },
  handle: {
    alignSelf: "center",
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.line,
    marginBottom: space.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heading: {
    fontFamily: fonts.semibold,
    fontSize: 17,
    lineHeight: 24,
    color: colors.ink,
  },
  close: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    marginTop: space.lg,
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: space.lg,
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.ink,
  },
  label: {
    marginTop: space.lg,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  chipRow: {
    marginTop: space.sm,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: space.sm,
  },
  chip: {
    height: 38,
    paddingHorizontal: space.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  chipIdle: {
    backgroundColor: colors.paper,
    borderColor: colors.line,
  },
  chipText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  chipTextActive: {
    fontFamily: fonts.semibold,
    color: colors.paper,
  },
  dueChipActive: {
    backgroundColor: colors.accentWash,
    borderColor: colors.accent,
  },
  dueChipTextActive: {
    fontFamily: fonts.semibold,
    color: colors.accent,
  },
  error: {
    marginTop: space.md,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
    color: "#D92D20",
  },
  submit: {
    marginTop: space.xl,
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  submitDisabled: {
    opacity: 0.45,
  },
  submitText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.paper,
  },
  pressed: {
    opacity: 0.85,
  },
});
