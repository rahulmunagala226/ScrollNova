import { describe, it, expect } from 'vitest';
import { analyzeReelMock, inferInterestMock, detectGapsMock, generateRecommendationMock } from '../src/lib/ai/mock/mock-ai';

describe('Mock AI Agents', () => {
  it('analyzes a reel correctly', async () => {
    const res = await analyzeReelMock({ title: 'Java Memory Leak Meme' });
    expect(res).toBeDefined();
    expect(res.topics).toContain('Java');
  });

  it('infers interests correctly', async () => {
    const res = await inferInterestMock([{ reelId: '1', action: 'like' }]);
    expect(res).toBeDefined();
    expect(res.strongInterests).toBeInstanceOf(Array);
  });

  it('detects knowledge gaps correctly', async () => {
    const res = await detectGapsMock(['Java']);
    expect(res).toBeDefined();
    expect(res.gaps).toBeInstanceOf(Array);
  });

  it('generates recommendations correctly', async () => {
    const res = await generateRecommendationMock({ interests: ['Java'] });
    expect(res).toBeDefined();
    expect(res.recommendation).toBeDefined();
  });
});
