/** Optional V8 extension used by unmodified ts-fsrs. No runtime polyfill. */
interface ErrorConstructor {
  captureStackTrace?(targetObject: object, constructorOpt?: Function): void;
}
