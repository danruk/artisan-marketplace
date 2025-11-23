import dotenv from 'dotenv';

dotenv.config({ path: '.env' });

export const mockQuery = jest.fn();

export const mockPool = {
  query: mockQuery,
  connect: jest.fn().mockResolvedValue({
    query: mockQuery,
    release: jest.fn(),
  }),
  end: jest.fn(),
};

jest.setTimeout(10000);

beforeAll(() => {
  console.log('Starting backend tests...');
});

afterEach(() => {
  jest.clearAllMocks();
});

afterAll(() => {
  console.log('Backend tests completed');
});