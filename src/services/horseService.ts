import { supabase } from "../lib/supabase";
import { Horse } from "../types/horse";
import { File } from "expo-file-system";
/* Supabase-Teil: AI generiert */
export async function saveHorsePhoto(horseId: number, uri: string): Promise<Horse | null> {
const path = `${horseId}-${Date.now()}.jpg`;

const file = new File(uri);
const fileData = await file.arrayBuffer();

const { error: uploadError } = await supabase.storage
  .from("horse-photos")
  .upload(path, fileData, { contentType: "image/jpeg" });

  if (uploadError) {
    console.error("Fout bij uploaden:", uploadError.message);
    return null;
  }

  const { data: urlData } = supabase.storage
    .from("horse-photos")
    .getPublicUrl(path);

  const { data, error } = await supabase
    .from("horses")
    .update({ image_url: urlData.publicUrl })
    .eq("id", horseId)
    .select()
    .single();

  if (error) {
    console.error("Fout bij opslaan van foto:", error.message);
    return null;
  }

  return data as Horse;
}
/* Supabase-Teil: bis hierhin */