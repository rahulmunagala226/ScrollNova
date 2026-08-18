export async function analyzeReelMock(payload: any) {
  return { topics: ['Java', 'Backend'], summary: 'Mock AI analysis result' };
}

export async function inferInterestMock(interactions: any[]) {
  return { strongInterests: ['Java', 'APIs'], confidence: 0.92 };
}

export async function detectGapsMock(interests: string[]) {
  return { gaps: ['Backend APIs', 'Concurrency'] };
}

export async function generateRecommendationMock(context: any) {
  return { recommendation: 'Advanced Concurrency in Java', category: 'Backend', confidence: 0.95 };
}
