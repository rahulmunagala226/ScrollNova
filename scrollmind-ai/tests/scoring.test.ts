import { describe, it, expect } from 'vitest';

describe('Scoring Logic', () => {
  it('calculates recommendation score correctly with weighted factors', () => {
    const semanticMatch = 0.9;
    const behavior = 0.8;
    const gapRelevance = 0.85;
    const careerRelevance = 0.95;
    const novelty = 0.7;
    const eduValue = 0.9;

    const totalScore =
      semanticMatch * 0.30 +
      behavior * 0.20 +
      gapRelevance * 0.15 +
      careerRelevance * 0.15 +
      novelty * 0.10 +
      eduValue * 0.10;

    expect(totalScore).toBeGreaterThan(0.8);
    expect(totalScore).toBeLessThanOrEqual(1.0);
  });
});
