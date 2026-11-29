import { db } from '@/lib/firebase-admin';

export async function getProjects() {
  try {
    const snap = await db().collection('projects').orderBy('createdAt', 'desc').get();
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch {
    return [];
  }
}