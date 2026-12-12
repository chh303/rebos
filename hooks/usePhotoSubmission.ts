import { useState } from "react";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system/legacy";
import { useApp } from "../state/AppContext";
import { savePhoto } from "../utils/photos";
import { RebusTask, Submission } from "../models/types";

export function usePhotoSubmission(gameId: string, playerId: string | null) {
  const { state, dispatch } = useApp();
  const [busy, setBusy] = useState(false);

  const submissionFor = (taskId: string) =>
    state.submissions.find(
      (s) => s.gameId === gameId && s.taskId === taskId && s.playerId === playerId
    );

  async function submit(task: RebusTask, source: "camera" | "library") {
    if (busy || !playerId) return;
    setBusy(true);
    try {
      if(source === "camera") {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if(!perm.granted) {
          Alert.alert("Permission needed", "Allow camera access in Settings to take a photo.");
        return;
        }
      }
      
      const options: ImagePicker.ImagePickerOptions = { mediaTypes: ["images"], quality: 0.5};
      const result =  source === "camera"
            ? await ImagePicker.launchCameraAsync(options)
            : await ImagePicker.launchImageLibraryAsync(options);
          if(result.canceled) return;

      const previous = submissionFor(task.id);
      const id = Date.now().toString();
      const photoUri = await savePhoto(result.assets[0].uri, id);

      const submission: Submission = {
        id,
        gameId,
        taskId: task.id,
        playerId,
        photoUri,
        status: "pending",
        pointsAwarded: 0,
        submittedAt: Date.now(),
      };
      dispatch({ type: "submitPhoto", submission });
      
      if(previous) {
        await FileSystem.deleteAsync(previous.photoUri, { idempotent: true});
      }
    } catch (e: any) {
      console.error(e?.stack ?? e);
      Alert.alert("Something went wrong", "The photo could not be submitted.");
    } finally {
      setBusy(false);
    } 
  }

  function chooseSource(task: RebusTask) {
    const sub = submissionFor(task.id);
    const message = sub?.status === "pending" 
                    ? "This will replace the photo you already submitted."
                    : "Submit a photo";

    const open = (source: "camera" | "library") => setTimeout(() => submit(task, source), 400);

    Alert.alert(task.title, message, [
      { text: "Take photo", onPress: () => open("camera") },
      { text: "Choose from library", onPress: () => open("library") },
      { text: "Cancel", style: "cancel" },
    ]);
  }
  return { busy, submissionFor, chooseSource };
}
