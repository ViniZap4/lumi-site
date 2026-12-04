// Every catalog has the pt-BR catalog's shape (type-only import: no
// pt-BR strings end up in another language's chunk).
import type ptBR from './catalogs/pt-BR.ts';
import type docsPtBR from './catalogs/docs-pt-BR.ts';

type Widen<T> = T extends string
  ? string
  : T extends (...a: infer A) => infer R
    ? (...a: A) => Widen<R>
    : T extends readonly unknown[]
      ? { [K in keyof T]: Widen<T[K]> }
      : T extends object
        ? { [K in keyof T]: Widen<T[K]> }
        : T;

export type Messages = Widen<typeof ptBR>;
export type AppUi = Messages['ui'];
export type DocsDiagrams = Widen<typeof docsPtBR>;
