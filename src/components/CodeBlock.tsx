import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Pressable } from '../smd/TapPressable';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { repairText } from '../smd/textFix';

function CodeBlockInner({ code, rt, font }: { code: string; rt: { bg: string; text: string }; font?: string }) {
  const [copied, setCopied] = useState(false);
  const text = repairText(code);

  const copy = async () => {
    try {
      await Clipboard.setStringAsync(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <View style={[s.wrap, { backgroundColor: rt.text + '10' }]}>
      <Pressable onPress={copy} hitSlop={10} style={s.btn}>
        <Ionicons name={copied ? 'checkmark' : 'copy-outline'} size={16} color={rt.text + '80'} />
        {copied && <Text style={[s.hint, { color: rt.text + '80' }]}>Скопировано</Text>}
      </Pressable>
      <Text selectable style={[s.code, { color: rt.text, fontFamily: font ?? 'JetBrainsMono' }]}>{text}</Text>
    </View>
  );
}

// Мемоизирован: чанки Reader не перерендеривают код при скролле.
export const CodeBlock = React.memo(CodeBlockInner);

const s = StyleSheet.create({
  wrap: { borderRadius: 8, padding: 16, paddingTop: 34, marginVertical: 8, position: 'relative' },
  btn: { position: 'absolute', top: 8, right: 8, flexDirection: 'row', alignItems: 'center', gap: 4, padding: 4 },
  hint: { fontSize: 11 },
  code: { fontSize: 13, lineHeight: 20 },
});
