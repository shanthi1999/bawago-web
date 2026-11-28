import { env } from '@/shared/config';
import { HTTP_STATUS } from '@/shared/constants';
import { buildUrl, HttpError, httpClient, mockResponse } from './httpClient';

const jsonResponse = (data: unknown, init: ResponseInit = {}) =>
  new Response(JSON.stringify(data), { status: 200, ...init });

describe('httpClient', () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('joins base URL and path without duplicate slashes', () => {
    expect(buildUrl('/services', 'https://api.test/')).toBe('https://api.test/services');
    expect(buildUrl('services', 'https://api.test')).toBe('https://api.test/services');
  });

  it('performs GET requests against the configured API', async () => {
    fetchMock.mockResolvedValue(jsonResponse([{ slug: 'ride' }]));

    await expect(httpClient.get('/services')).resolves.toEqual([{ slug: 'ride' }]);

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe(`${env.apiBaseUrl}/services`);
    expect(init).toMatchObject({
      method: 'GET',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    });
  });

  it('serializes POST bodies as JSON', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ ok: true }));

    await httpClient.post('/bookings', { service: 'ride' });

    expect(fetchMock.mock.calls[0]![1]).toMatchObject({
      method: 'POST',
      body: JSON.stringify({ service: 'ride' }),
    });
  });

  it('throws HttpError for non-2xx responses', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse({}, { status: HTTP_STATUS.notFound, statusText: 'Not Found' }),
    );

    const error = await httpClient.get('/missing').catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(HttpError);
    expect(error).toMatchObject({ status: HTTP_STATUS.notFound, message: 'Not Found' });
  });

  it('aborts slow requests with a timeout error', async () => {
    fetchMock.mockImplementation(
      (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () =>
            reject(new DOMException('Aborted', 'AbortError')),
          );
        }),
    );

    await expect(httpClient.get('/slow', { timeoutMs: 10 })).rejects.toMatchObject({
      status: HTTP_STATUS.timeout,
    });
  });

  it('rethrows network failures untouched', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(httpClient.get('/offline')).rejects.toThrow('Failed to fetch');
  });
});

describe('mockResponse', () => {
  it('resolves with the provided data', async () => {
    await expect(mockResponse({ id: 1 })).resolves.toEqual({ id: 1 });
  });

  it('waits for the requested delay', async () => {
    vi.useFakeTimers();
    const resolved = vi.fn();
    void mockResponse('done', 200).then(resolved);

    await vi.advanceTimersByTimeAsync(199);
    expect(resolved).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(resolved).toHaveBeenCalledWith('done');
    vi.useRealTimers();
  });
});
