import { describe, it, expect, beforeEach, vi } from 'vitest';
import { CompetitionsSeeder } from './competitions.seeder';
import { COMPETITIONS } from './competitions.constants';

const mockPrisma = {
  competition: {
    findUnique: vi.fn(),
    create: vi.fn(),
  },
};

describe('CompetitionsSeeder', () => {
  let seeder: CompetitionsSeeder;

  beforeEach(() => {
    vi.clearAllMocks();
    seeder = new CompetitionsSeeder(mockPrisma as any);
  });

  it('creates all competitions when none exist', async () => {
    mockPrisma.competition.findUnique.mockResolvedValue(null);
    mockPrisma.competition.create.mockResolvedValue({});

    await seeder.seed();

    expect(mockPrisma.competition.create).toHaveBeenCalledTimes(COMPETITIONS.length);
  });

  it('skips competitions that already exist', async () => {
    // first two exist, rest do not
    mockPrisma.competition.findUnique
      .mockResolvedValueOnce({ id: '1' })
      .mockResolvedValueOnce({ id: '2' })
      .mockResolvedValue(null);
    mockPrisma.competition.create.mockResolvedValue({});

    await seeder.seed();

    expect(mockPrisma.competition.create).toHaveBeenCalledTimes(COMPETITIONS.length - 2);
  });

  it('creates nothing when all competitions already exist', async () => {
    mockPrisma.competition.findUnique.mockResolvedValue({ id: 'exists' });

    await seeder.seed();

    expect(mockPrisma.competition.create).not.toHaveBeenCalled();
  });
});
