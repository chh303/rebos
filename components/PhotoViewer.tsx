import { Modal, View, Image, Pressable, Text, StyleSheet } from "react-native";

type Props = {
  uri: string | null;
  onClose: () => void;
};

export function PhotoViewer({ uri, onClose }: Props) {
  return (
    <Modal visible={uri !== null} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        {uri && <Image source={{ uri }} style={styles.image} resizeMode="contain" /> }
        <Pressable
          onPress={onClose}
          style={({ pressed }) => [styles.close, {opacity: pressed ? 0.5 : 1 }]}
        >
          <Text style={styles.closeText}>Close</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: "100%", height: "80%" },
  close: {
    position: "absolute",
    top: 60,
    right: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
    backgroundColor: "rgba(255,255,255,0,2)",
  },
  closeText: { color: "white", fontWeight: "600"},
});
