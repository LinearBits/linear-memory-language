// Types only: a runtime re-export would put the decoder's components and
// stylesheet into every chunk that imports this barrel. Code that renders the
// decoder imports `./decoder` directly; the house imports `./house`.
export type * from './decoder';
