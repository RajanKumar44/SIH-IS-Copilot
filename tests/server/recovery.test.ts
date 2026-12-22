import { afterEach, expect, it, vi } from 'vitest';
import { getServerContext } from '../../server/config';

const readCatalog = vi.hoisted(() => vi.fn());
vi.mock('../../src/engine/repository/supabaseRepository', () => ({
  SupabaseStandardsRepository: class {
    name = 'supabase:pgvector';
    datasetInfo = readCatalog;
  },
}));

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

it('retries a failed Supabase startup once after cooldown and retains the recovered catalog', async () => {
  vi.useFakeTimers();
  vi.stubEnv('SUPABASE_URL', 'https://example.invalid');
  vi.stubEnv('SUPABASE_SECRET_KEY', 'test-only');
  vi.stubEnv('AI_PROVIDER', 'demo');
  vi.stubEnv('EMBEDDING_PROVIDER', 'local');
  readCatalog.mockRejectedValueOnce(new Error('temporary outage')).mockResolvedValue({ standardCount: 1 });

  const fallback = await getServerContext();
  expect(fallback.repo.name).toMatch(/^memory:/);
  vi.advanceTimersByTime(59_999);
  expect(await getServerContext()).toBe(fallback);
  expect(readCatalog).toHaveBeenCalledTimes(1);

  vi.advanceTimersByTime(1);
  const [first, second] = await Promise.all([getServerContext(), getServerContext()]);
  expect(first).toBe(second);
  expect(first.repo.name).toBe('supabase:pgvector');
  vi.advanceTimersByTime(120_000);
  expect(await getServerContext()).toBe(first);
  expect(readCatalog).toHaveBeenCalledTimes(2);
});
