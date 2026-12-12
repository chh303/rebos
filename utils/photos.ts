import * as FileSystem from "expo-file-system/legacy";

export async function savePhoto(tempUri: string, id: string): Promise<string> {
  const dest = `${FileSystem.documentDirectory}${id}.jpg`;
  await FileSystem.copyAsync({ from: tempUri, to: dest });
  return dest;
}
