import { describe, it, expect, beforeEach, vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';
import { CompetitionsService } from './competitions.service';

const mockPrisma = {
  competition: {
    create: vi.fn(),
    findMany: vi.fn(),
    findUnique: vi.fn(),
  },
};

describe('CompetitionsService', () => {
  let service: CompetitionsService;

  beforeEach(() => {
    vi.clearAllMocks();
    service = new CompetitionsService(mockPrisma as any);
  });

  it('creates a competition', async () => {
    const dto = { name: 'Premier League', country: 'England', season: '2024/25' };
    mockPrisma.competition.create.mockResolvedValue({ id: '1', ...dto });

    const result = await service.create(dto);

    expect(mockPrisma.competition.create).toHaveBeenCalledWith({ data: dto });
    expect(result.name).toBe('Premier League');
  });

  it('returns all competitions ordered by name', async () => {
    const list = [
      { id: '1', name: 'Bundesliga', country: 'Germany', season: '2024/25' },
      { id: '2', name: 'LaLiga',     country: 'Spain',   season: '2024/25' },
    ];
    mockPrisma.competition.findMany.mockResolvedValue(list);

    const result = await service.findAll();

    expect(mockPrisma.competition.findMany).toHaveBeenCalledWith({ orderBy: { name: 'asc' } });
    expect(result).toHaveLength(2);
  });

  it('returns a competition by id', async () => {
    const competition = { id: 'abc', name: 'Serie A', country: 'Italy', season: '2024/25' };
    mockPrisma.competition.findUnique.mockResolvedValue(competition);

    const result = await service.findOne('abc');

    expect(result.name).toBe('Serie A');
  });

  it('throws NotFoundException when competition does not exist', async () => {
    mockPrisma.competition.findUnique.mockResolvedValue(null);

    await expect(service.findOne('nonexistent')).rejects.toThrow(NotFoundException);
  });
});
