import type {
  AuditLog,
  Level,
  Protocol,
  SportTitle,
  TestType,
  TextToNumberMapping,
  User,
} from '@gto/lib/types';

type DelegateArgs = { data?: unknown } & Record<string, unknown>;

type Delegate<T> = {
  findUnique: (args?: DelegateArgs) => Promise<T | null>;
  findFirst: (args?: DelegateArgs) => Promise<T | null>;
  findMany: (args?: DelegateArgs) => Promise<T[]>;
  create: (args?: DelegateArgs) => Promise<T>;
  update: (args?: DelegateArgs) => Promise<T>;
  delete: (args?: DelegateArgs) => Promise<T>;
  deleteMany: (args?: DelegateArgs) => Promise<{ count: number }>;
  count: (args?: DelegateArgs) => Promise<number>;
};

// Заглушка-делегат, используется когда Prisma-клиент недоступен
function createEmptyDelegate<T>(): Delegate<T> {
  return {
    findUnique: async () => null,
    findFirst: async () => null,
    findMany: async () => [],
    create: async (args) => (args?.data ?? {}) as T,
    update: async (args) => (args?.data ?? {}) as T,
    delete: async (args) => (args?.data ?? {}) as T,
    deleteMany: async () => ({ count: 0 }),
    count: async () => 0,
  };
}

export const prisma = {
  user: createEmptyDelegate<User>(),
  protocol: createEmptyDelegate<Protocol>(),
  passwordResetToken: createEmptyDelegate<Record<string, unknown>>(),
  auditLog: createEmptyDelegate<AuditLog>(),
  testType: createEmptyDelegate<TestType>(),
  level: createEmptyDelegate<Level>(),
  sportTitle: createEmptyDelegate<SportTitle>(),
  textMapping: createEmptyDelegate<TextToNumberMapping>(),
  textToNumberMapping: createEmptyDelegate<TextToNumberMapping>(),
};
