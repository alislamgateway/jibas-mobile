import { db, auth, doc, setDoc, serverTimestamp } from "@/firebase";

export async function syncBiometricsToFirestore(biometrics: any[], userId: string) {
  if (!userId || !biometrics.length) return;

  console.log(`Syncing ${biometrics.length} biometric records for user ${userId}`);

  const promises = biometrics.map(async (record) => {
    // Create a unique ID for the record to avoid duplicates
    // Format: nomor_induk_tanggal_jam_type_status
    const statusSuffix = record.status ? `_${record.status}` : '';
    const datePart = record.tanggal.includes('T') ? record.tanggal.split('T')[0] : record.tanggal;
    const jamPart = record.jam ? record.jam.replace(/:/g, '-') : '00-00-00';
    const biometricId = `${record.nomor_induk}_${datePart}_${jamPart}_${record.type}${statusSuffix}`;
    
    const docRef = doc(db, "biometrics", biometricId);
    
    try {
      await setDoc(docRef, {
        id: record.id || null,
        nomor_induk: String(record.nomor_induk),
        nama: record.nama,
        tanggal: record.tanggal,
        jam: record.jam,
        type: record.type,
        status: record.status || null,
        keterangan: record.keterangan || null,
        machine_id: record.machine_id || null,
        face_token: record.face_token || null,
        userId: userId,
        createdAt: serverTimestamp()
      }, { merge: true });
    } catch (error) {
      // We don't want to block the UI if one record fails, but we should log it
      console.error(`Failed to sync biometric record ${biometricId}:`, error);
    }
  });

  try {
    await Promise.all(promises);
    console.log("Biometric sync completed successfully");
  } catch (error) {
    console.error("Error during biometric sync batch:", error);
  }
}
