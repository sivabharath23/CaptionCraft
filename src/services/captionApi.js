const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Generates 3 Instagram captions from the backend API.
 * @param {string} topic
 * @param {string} tone
 * @returns {Promise<{ captions: string[], topic: string, tone: string, generatedAt: string }>}
 */
export async function generateCaptions(topic, tone) {
  const res = await fetch(`${API_BASE}/generate-caption`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, tone }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Failed to generate captions');
  }

  return data;
}
