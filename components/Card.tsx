import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = { title: string; children?: ReactNode };

export default function Card({title, children }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
} 

const styles = StyleSheet.create({
  card: {minWidth: "100%", padding: 16, borderRadius: 0, backgroundColor: "white" },
  title: { fontWeight: "bold", marginBottom: 4 },
});
