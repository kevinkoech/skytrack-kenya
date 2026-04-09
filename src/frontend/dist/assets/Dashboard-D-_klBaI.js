const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MapView-BqmsMz9m.js","assets/index-eVKsNbQg.js","assets/index-CwKpMJKI.css","assets/MapView-Bvr-Ab8i.css"])))=>i.map(i=>d[i]);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a;
import { S as Subscribable, p as pendingThenable, r as resolveEnabled, s as shallowEqualObjects, a as resolveStaleTime, n as noop, e as environmentManager, i as isValidTimeout, t as timeUntilStale, b as timeoutManager, f as focusManager, c as fetchState, d as replaceData, g as notifyManager, h as reactExports, j as shouldThrowError, u as useQueryClient, k as jsxRuntimeExports, R as React, l as clsx, m as cn, I as InlineLoader, o as SkeletonBlock, L as LoadingState, _ as __vitePreload } from "./index-eVKsNbQg.js";
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup == "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup == "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
var REACT_LAZY_TYPE = Symbol.for("react.lazy");
var use = React[" use ".trim().toString()];
function isPromiseLike(value) {
  return typeof value === "object" && value !== null && "then" in value;
}
function isLazyComponent(element) {
  return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
}
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const SlotClone = /* @__PURE__ */ createSlotClone(ownerName);
  const Slot2 = reactExports.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    if (isLazyComponent(children) && typeof use === "function") {
      children = use(children._payload);
    }
    const childrenArray = reactExports.Children.toArray(children);
    const slottable = childrenArray.find(isSlottable);
    if (slottable) {
      const newElement = slottable.props.children;
      const newChildren = childrenArray.map((child) => {
        if (child === slottable) {
          if (reactExports.Children.count(newElement) > 1) return reactExports.Children.only(null);
          return reactExports.isValidElement(newElement) ? newElement.props.children : null;
        } else {
          return child;
        }
      });
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children: reactExports.isValidElement(newElement) ? reactExports.cloneElement(newElement, void 0, newChildren) : null });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children });
  });
  Slot2.displayName = `${ownerName}.Slot`;
  return Slot2;
}
var Slot = /* @__PURE__ */ createSlot("Slot");
// @__NO_SIDE_EFFECTS__
function createSlotClone(ownerName) {
  const SlotClone = reactExports.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    if (isLazyComponent(children) && typeof use === "function") {
      children = use(children._payload);
    }
    if (reactExports.isValidElement(children)) {
      const childrenRef = getElementRef(children);
      const props2 = mergeProps(slotProps, children.props);
      if (children.type !== reactExports.Fragment) {
        props2.ref = forwardedRef ? composeRefs(forwardedRef, childrenRef) : childrenRef;
      }
      return reactExports.cloneElement(children, props2);
    }
    return reactExports.Children.count(children) > 1 ? reactExports.Children.only(null) : null;
  });
  SlotClone.displayName = `${ownerName}.SlotClone`;
  return SlotClone;
}
var SLOTTABLE_IDENTIFIER = Symbol("radix.slottable");
function isSlottable(child) {
  return reactExports.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
function mergeProps(slotProps, childProps) {
  const overrideProps = { ...childProps };
  for (const propName in childProps) {
    const slotPropValue = slotProps[propName];
    const childPropValue = childProps[propName];
    const isHandler = /^on[A-Z]/.test(propName);
    if (isHandler) {
      if (slotPropValue && childPropValue) {
        overrideProps[propName] = (...args) => {
          const result = childPropValue(...args);
          slotPropValue(...args);
          return result;
        };
      } else if (slotPropValue) {
        overrideProps[propName] = slotPropValue;
      }
    } else if (propName === "style") {
      overrideProps[propName] = { ...slotPropValue, ...childPropValue };
    } else if (propName === "className") {
      overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
    }
  }
  return { ...slotProps, ...overrideProps };
}
function getElementRef(element) {
  var _a2, _b;
  let getter = (_a2 = Object.getOwnPropertyDescriptor(element.props, "ref")) == null ? void 0 : _a2.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = (_b = Object.getOwnPropertyDescriptor(element, "ref")) == null ? void 0 : _b.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
const falsyToString = (value) => typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
const cx = clsx;
const cva = (base, config) => (props) => {
  var _config_compoundVariants;
  if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
  const { variants, defaultVariants } = config;
  const getVariantClassNames = Object.keys(variants).map((variant) => {
    const variantProp = props === null || props === void 0 ? void 0 : props[variant];
    const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
    if (variantProp === null) return null;
    const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
    return variants[variant][variantKey];
  });
  const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param) => {
    let [key, value] = param;
    if (value === void 0) {
      return acc;
    }
    acc[key] = value;
    return acc;
  }, {});
  const getCompoundVariantClassNames = config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param) => {
    let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
    return Object.entries(compoundVariantOptions).every((param2) => {
      let [key, value] = param2;
      return Array.isArray(value) ? value.includes({
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key]) : {
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key] === value;
    }) ? [
      ...acc,
      cvClass,
      cvClassName
    ] : acc;
  }, []);
  return cx(base, getVariantClassNames, getCompoundVariantClassNames, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
};
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "button",
      className: cn(buttonVariants({ variant, size, className })),
      ...props
    }
  );
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$h = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
];
const Crosshair = createLucideIcon("crosshair", __iconNode$h);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$g = [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
];
const Droplets = createLucideIcon("droplets", __iconNode$g);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$f = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$f);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$e = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
];
const Gauge = createLucideIcon("gauge", __iconNode$e);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$d = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$d);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$c = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$c);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$b = [["path", { d: "m8 3 4 8 5-5 5 15H2L8 3z", key: "otkl63" }]];
const Mountain = createLucideIcon("mountain", __iconNode$b);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$a = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
];
const Navigation = createLucideIcon("navigation", __iconNode$a);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$9 = [
  [
    "path",
    {
      d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
      key: "1v9wt8"
    }
  ]
];
const Plane = createLucideIcon("plane", __iconNode$9);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$8 = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
];
const Radio = createLucideIcon("radio", __iconNode$8);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$7);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  [
    "path",
    {
      d: "m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",
      key: "dzhfyz"
    }
  ],
  ["path", { d: "M16.5 7.5 19 5", key: "1ltcjm" }],
  [
    "path",
    {
      d: "m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",
      key: "nfoymv"
    }
  ],
  ["path", { d: "M9 21a6 6 0 0 0-6-6", key: "1iajcf" }],
  [
    "path",
    {
      d: "M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",
      key: "nv9zqy"
    }
  ]
];
const Satellite = createLucideIcon("satellite", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
];
const Thermometer = createLucideIcon("thermometer", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
  ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
  ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const WifiOff = createLucideIcon("wifi-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
function ErrorState({
  title = "Data unavailable",
  message = "An error occurred while fetching data.",
  onRetry,
  className,
  variant = "full"
}) {
  if (variant === "inline") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cn("flex items-center gap-2 text-destructive", className),
        "data-ocid": "error-state-inline",
        role: "alert",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs truncate", children: message }),
          onRetry && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onRetry,
              className: "ml-auto shrink-0 text-muted-foreground hover:text-foreground transition-colors",
              "aria-label": "Retry",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3 w-3" })
            }
          )
        ]
      }
    );
  }
  if (variant === "banner") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cn(
          "flex items-center gap-3 rounded border border-destructive/30 bg-destructive/10 px-4 py-2.5",
          className
        ),
        "data-ocid": "error-state-banner",
        role: "alert",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            WifiOff,
            {
              className: "h-4 w-4 shrink-0 text-destructive",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs font-medium text-destructive uppercase tracking-wider", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground truncate", children: message })
          ] }),
          onRetry && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: onRetry,
              className: "shrink-0 h-7 text-xs border-destructive/40 text-destructive hover:bg-destructive/10",
              "data-ocid": "error-retry-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "mr-1.5 h-3 w-3", "aria-hidden": "true" }),
                "Retry"
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex flex-col items-center justify-center gap-4 p-8 text-center",
        className
      ),
      "data-ocid": "error-state-full",
      role: "alert",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          TriangleAlert,
          {
            className: "h-6 w-6 text-destructive",
            "aria-hidden": "true"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-semibold text-destructive uppercase tracking-widest", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 max-w-xs text-xs text-muted-foreground leading-relaxed", children: message })
        ] }),
        onRetry && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            onClick: onRetry,
            className: "border-destructive/40 text-destructive hover:bg-destructive/10",
            "data-ocid": "error-retry-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "mr-2 h-3.5 w-3.5", "aria-hidden": "true" }),
              "Try Again"
            ]
          }
        )
      ]
    }
  );
}
function compassDir$1(deg) {
  if (deg === null) return "—";
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}
function verticalRateIcon(rate) {
  if (rate === null) return "→";
  if (rate > 0.5) return "↑";
  if (rate < -0.5) return "↓";
  return "→";
}
function AircraftRow({ aircraft, index }) {
  const altM = aircraft.altitudeM !== null ? Math.round(aircraft.altitudeM) : null;
  const altFt = aircraft.altitudeM !== null ? Math.round(aircraft.altitudeM * 3.28084) : null;
  const speedKmh = aircraft.groundSpeedKmh !== null ? Math.round(aircraft.groundSpeedKmh) : null;
  const speedKts = aircraft.groundSpeedKmh !== null ? Math.round(aircraft.groundSpeedKmh / 1.852) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "grid gap-1 px-3 py-2.5 border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors cursor-default",
        "grid-cols-[20px_1fr_auto]"
      ),
      "data-ocid": `aircraft-row-${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center pt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-aircraft pulse-dot shrink-0" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-bold text-aircraft tracking-wide leading-none", children: aircraft.callsign || aircraft.icao24.toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: aircraft.originCountry })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[11px] text-foreground tabular-nums", children: [
              altM !== null ? `${altM.toLocaleString()} m` : "— m",
              altFt !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground/60 ml-1", children: [
                "(",
                altFt.toLocaleString(),
                " ft)"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border/60", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[11px] text-foreground tabular-nums", children: [
              speedKmh !== null ? `${speedKmh} km/h` : "— km/h",
              speedKts !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground/60 ml-1", children: [
                "(",
                speedKts,
                " kts)"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border/60", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[11px] text-muted-foreground", children: [
              "HDG",
              " ",
              aircraft.trackDeg !== null ? `${Math.round(aircraft.trackDeg)}° ${compassDir$1(aircraft.trackDeg)}` : "—"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] text-muted-foreground", children: verticalRateIcon(aircraft.verticalRateMs) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-end justify-center", children: aircraft.distanceKm !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold text-foreground tabular-nums", children: aircraft.distanceKm < 100 ? aircraft.distanceKm.toFixed(1) : Math.round(aircraft.distanceKm) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: "km" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: "—" }) })
      ]
    }
  );
}
function AircraftPanel({
  aircraft,
  count,
  isLoading,
  isError,
  lastUpdated,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col overflow-hidden",
        className
      ),
      "data-ocid": "aircraft-panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-border/60 scanline shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "h-3.5 w-3.5 text-aircraft", "aria-hidden": "true" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "ADS‑B · Aircraft" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "font-mono text-[11px] font-bold px-1.5 py-0.5 rounded",
                  count > 0 ? "bg-aircraft/20 text-aircraft" : "bg-muted text-muted-foreground"
                ),
                children: count
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(InlineLoader, {}),
            lastUpdated && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground/60 tabular-nums", children: new Date(lastUpdated).toLocaleTimeString("en-KE", {
              timeZone: "Africa/Nairobi",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: false
            }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[20px_1fr_auto] gap-1 px-3 py-1.5 bg-muted/30 border-b border-border/30 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70", children: "Callsign · Alt · Speed · Heading" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70 text-right", children: "Dist" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-1 overflow-y-auto min-h-0",
            style: { maxHeight: "320px" },
            children: [
              isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                ErrorState,
                {
                  variant: "inline",
                  message: "ADS-B feed unavailable — showing demo data",
                  className: "px-3 py-2"
                }
              ),
              isLoading && count === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0.5 p-3", children: ["a1", "a2", "a3", "a4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonBlock, { className: "h-10 w-full" }, k)) }) : aircraft.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-10 gap-3 text-center px-4",
                  "data-ocid": "aircraft-empty",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Plane,
                      {
                        className: "h-5 w-5 text-muted-foreground",
                        "aria-hidden": "true"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs font-semibold text-muted-foreground uppercase tracking-widest", children: "No Aircraft Detected" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] text-muted-foreground/60 mt-1", children: "Scanning 250km radius…" })
                    ] })
                  ]
                }
              ) : aircraft.map((ac, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(AircraftRow, { aircraft: ac, index: i }, ac.icao24))
            ]
          }
        )
      ]
    }
  );
}
function getAltitudeTrend(history) {
  if (history.length < 2) return "stable";
  const delta = history[history.length - 1] - history[history.length - 2];
  if (delta > 0.5) return "up";
  if (delta < -0.5) return "down";
  return "stable";
}
function AltitudeDisplay({
  altitudeM,
  isLoading,
  className
}) {
  const historyRef = reactExports.useRef([]);
  const [trend, setTrend] = reactExports.useState("stable");
  const [display, setDisplay] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (altitudeM === null) return;
    const hist = historyRef.current;
    hist.push(altitudeM);
    if (hist.length > 3) hist.shift();
    setTrend(getAltitudeTrend(hist));
    setDisplay(altitudeM);
  }, [altitudeM]);
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trend === "up" ? "text-elevation" : trend === "down" ? "text-destructive" : "text-muted-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col",
        className
      ),
      "data-ocid": "altitude-display",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-border/60 scanline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "ALT · Altitude MSL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground/60 uppercase tracking-wider", children: "GPS" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex flex-col items-center justify-center p-4 gap-2", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonBlock, { className: "h-14 w-32" }) : display !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-6xl font-bold text-elevation leading-none tabular-nums", children: Math.round(display) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl text-elevation/70 leading-none", children: "m" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              TrendIcon,
              {
                className: cn("h-4 w-4", trendColor),
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "font-mono text-[11px] uppercase tracking-widest",
                  trendColor
                ),
                children: trend === "up" ? "Ascending" : trend === "down" ? "Descending" : "Level"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[11px] text-muted-foreground/60 tabular-nums mt-1", children: [
            Math.round(display * 3.28084).toLocaleString(),
            " ft MSL"
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-5xl font-bold text-muted-foreground/30 leading-none", children: "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] text-muted-foreground/60 uppercase tracking-widest", children: "No GPS Alt" })
        ] }) }),
        display !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 pb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted/50 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full rounded-full bg-elevation transition-all duration-700",
              style: { width: `${Math.min(100, display / 5200 * 100)}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground/50", children: "0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground/50", children: "5200m (Mt Kenya)" })
          ] })
        ] })
      ]
    }
  );
}
function EATClock() {
  const [time, setTime] = reactExports.useState("");
  const [date, setDate] = reactExports.useState("");
  reactExports.useEffect(() => {
    function tick() {
      const now = /* @__PURE__ */ new Date();
      const eat = new Intl.DateTimeFormat("en-KE", {
        timeZone: "Africa/Nairobi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(now);
      const d = new Intl.DateTimeFormat("en-KE", {
        timeZone: "Africa/Nairobi",
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric"
      }).format(now);
      setTime(eat);
      setDate(d);
    }
    tick();
    const id = setInterval(tick, 1e3);
    return () => clearInterval(id);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end min-w-0", "data-ocid": "eat-clock", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold text-foreground tabular-nums leading-none", children: time }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground tracking-widest mt-0.5", children: [
      "EAT · ",
      date
    ] })
  ] });
}
function StatusPip({ active, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", title: label, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "h-1.5 w-1.5 rounded-full",
        active ? "bg-chart-3 pulse-dot" : "bg-muted-foreground/40"
      ),
      "aria-label": `${label} ${active ? "active" : "inactive"}`
    }
  ) });
}
function Layout({
  children,
  className,
  gpsActive = false,
  adsbActive = false,
  wxActive = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "header",
      {
        className: "sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-border bg-card px-4 py-2.5 shadow-xs",
        "data-ocid": "app-header",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded border border-primary/30 bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "h-4 w-4 text-primary", "aria-hidden": "true" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-base font-semibold text-foreground leading-none tracking-tight", children: "SkyTrack Kenya" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground tracking-widest mt-0.5 uppercase", children: "Situational Awareness" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:flex items-center gap-3 px-3 py-1 rounded border border-border bg-background/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusPip, { active: gpsActive, label: "GPS" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: "GPS" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-px bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusPip, { active: adsbActive, label: "ADS-B" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: "ADS‑B" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-px bg-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusPip, { active: wxActive, label: "Weather" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: "WX" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors",
                "aria-label": "Radar view",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { className: "h-3.5 w-3.5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors",
                "aria-label": "Satellite view",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Satellite, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(EATClock, {})
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: cn("flex-1 bg-background", className), children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-border bg-card/80 px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-center text-[10px] text-muted-foreground tracking-wide", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " · Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-primary hover:underline transition-colors",
          children: "caffeine.ai"
        }
      )
    ] }) })
  ] });
}
function compassDir(deg) {
  if (deg === null) return "—";
  const dirs = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW"
  ];
  return dirs[Math.round(deg / 22.5) % 16];
}
function accuracyLabel(acc) {
  if (acc <= 5) return { label: "Excellent", color: "text-elevation" };
  if (acc <= 15) return { label: "Good", color: "text-elevation" };
  if (acc <= 50) return { label: "Fair", color: "text-aircraft" };
  return { label: "Poor", color: "text-destructive" };
}
function LocationCard({
  position,
  isLoading,
  error,
  className
}) {
  const acc = position ? accuracyLabel(position.accuracy) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col",
        className
      ),
      "data-ocid": "location-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-border/60 scanline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "GPS · Position" }),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(InlineLoader, {}),
          position && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn("h-1.5 w-1.5 rounded-full bg-chart-3 pulse-dot")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-elevation uppercase tracking-widest", children: "Live" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-3 space-y-2", children: [
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorState, { variant: "inline", message: error }),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["s1", "s2", "s3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonBlock, { className: "h-7 w-full" }, k)) }),
          position && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded border border-border/50 bg-background/60 px-2.5 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5", children: "Latitude" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-sm font-semibold text-foreground tabular-nums", children: [
                  position.lat.toFixed(5),
                  "°"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded border border-border/50 bg-background/60 px-2.5 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5", children: "Longitude" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-sm font-semibold text-foreground tabular-nums", children: [
                  position.lon.toFixed(5),
                  "°"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 rounded border border-border/50 bg-background/60 px-2.5 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Crosshair, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] uppercase tracking-widest text-muted-foreground", children: "Accuracy" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-semibold tabular-nums text-foreground", children: [
                  "±",
                  position.accuracy.toFixed(0),
                  "m"
                ] }),
                acc && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: cn(
                      "font-mono text-[10px] uppercase tracking-wider",
                      acc.color
                    ),
                    children: acc.label
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded border border-border/50 bg-background/60 px-2.5 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: "Heading" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold text-foreground", children: position.heading !== null ? compassDir(position.heading) : "—" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded border border-border/50 bg-background/60 px-2.5 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: "Speed" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold text-foreground", children: position.speed !== null ? `${(position.speed * 3.6).toFixed(1)} km/h` : "—" })
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function MountainRow({ landmark, rank }) {
  const isNearest = rank === 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex items-start justify-between gap-3 px-3 py-2.5 border-b border-border/30 last:border-0",
        isNearest && "bg-muted/20"
      ),
      "data-ocid": `mountain-row-${rank}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[10px] font-bold mt-0.5",
                isNearest ? "bg-elevation/20 text-elevation" : "bg-muted/50 text-muted-foreground"
              ),
              children: rank + 1
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "font-mono text-sm font-semibold truncate",
                  isNearest ? "text-elevation" : "text-foreground"
                ),
                children: landmark.name
              }
            ),
            landmark.elevationM && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[11px] text-muted-foreground mt-0.5", children: [
              landmark.elevationM.toLocaleString(),
              " m elevation"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold text-foreground tabular-nums", children: landmark.distanceKm < 100 ? landmark.distanceKm.toFixed(1) : Math.round(landmark.distanceKm) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: "km" })
        ] })
      ]
    }
  );
}
function MountainPanel({
  mountains,
  isLoading,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col overflow-hidden",
        className
      ),
      "data-ocid": "mountain-panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-border/60 scanline shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mountain, { className: "h-3.5 w-3.5 text-elevation", "aria-hidden": "true" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Terrain · Mountains" })
          ] }),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(InlineLoader, {})
        ] }),
        !isLoading && mountains.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 py-3 border-b border-border/30 bg-muted/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-1", children: "Nearest Peak" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg font-bold text-elevation", children: mountains[0].name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-2xl font-bold text-foreground tabular-nums", children: [
              mountains[0].distanceKm < 100 ? mountains[0].distanceKm.toFixed(1) : Math.round(mountains[0].distanceKm),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-muted-foreground ml-1", children: "km" })
            ] })
          ] }),
          mountains[0].elevationM && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground mt-0.5", children: [
            "Summit: ",
            mountains[0].elevationM.toLocaleString(),
            " m ·",
            " ",
            Math.round(mountains[0].elevationM * 3.28084).toLocaleString(),
            " ",
            "ft"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto min-h-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0.5 p-3", children: ["m1", "m2", "m3", "m4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonBlock, { className: "h-10 w-full" }, k)) }) : mountains.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-8 gap-2 text-center px-4",
            "data-ocid": "mountain-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Mountain,
                {
                  className: "h-8 w-8 text-muted-foreground/30",
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: "No mountain data" })
            ]
          }
        ) : mountains.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(MountainRow, { landmark: m, rank: i }, m.name)) })
      ]
    }
  );
}
function MetricRow({ icon, label, value, accent }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 py-1.5 border-b border-border/40 last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0", children: icon }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] uppercase tracking-widest", children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: cn(
          "font-mono text-sm font-semibold tabular-nums",
          accent ? "text-elevation" : "text-foreground"
        ),
        children: value
      }
    )
  ] });
}
function windDirection(deg) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}
function WeatherCard({
  parsed,
  isLoading,
  isError,
  lastUpdated,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-lg border border-border bg-card shadow-instrument flex flex-col",
        className
      ),
      "data-ocid": "weather-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-border/60 scanline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "WX · Weather" }),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(InlineLoader, {}),
          lastUpdated && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground/60 tabular-nums", children: new Date(lastUpdated).toLocaleTimeString("en-KE", {
            timeZone: "Africa/Nairobi",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-3 space-y-1", children: [
          isError && /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorState, { variant: "inline", message: "Weather data unavailable" }),
          (parsed || isLoading) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 pb-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonBlock, { className: "h-12 w-24" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-5xl font-bold text-elevation leading-none tabular-nums", children: parsed.tempC.toFixed(1) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl text-elevation/70", children: "°C" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[11px] text-muted-foreground mt-1 uppercase tracking-widest", children: [
                "Feels ",
                parsed.feelsLikeC.toFixed(1),
                "°C"
              ] })
            ] }) }),
            parsed && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", "aria-label": parsed.description, children: parsed.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground text-right max-w-[90px] leading-tight", children: parsed.description })
            ] })
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["h1", "h2", "h3", "h4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonBlock, { className: "h-6 w-full" }, k)) }) : parsed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "h-3.5 w-3.5" }),
                label: "Humidity",
                value: `${parsed.humidity}%`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Gauge, { className: "h-3.5 w-3.5" }),
                label: "Pressure",
                value: `${parsed.pressureHpa.toFixed(1)} hPa`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { className: "h-3.5 w-3.5" }),
                label: "Wind",
                value: `${parsed.windSpeedKmh.toFixed(0)} km/h ${windDirection(parsed.windDeg)}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5" }),
                label: "Visibility",
                value: `${parsed.visibilityKm.toFixed(1)} km`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Thermometer, { className: "h-3.5 w-3.5" }),
                label: "Dew Point",
                value: `${parsed.dewPointC.toFixed(1)}°C`
              }
            )
          ] }) : null
        ] })
      ]
    }
  );
}
const REFRESH_INTERVAL_MS$1 = 3e4;
const DEFAULT_RADIUS_KM = 250;
function buildBoundingBox(lat, lon, radiusKm) {
  const deltaLat = radiusKm / 111;
  const deltaLon = radiusKm / (111 * Math.cos(lat * Math.PI / 180));
  return {
    lamin: lat - deltaLat,
    lamax: lat + deltaLat,
    lomin: lon - deltaLon,
    lomax: lon + deltaLon
  };
}
function haversineKm$1(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
async function fetchAircraftFromOpenSky(lat, lon, radiusKm) {
  const bb = buildBoundingBox(lat, lon, radiusKm);
  const url = `https://opensky-network.org/api/states/all?lamin=${bb.lamin.toFixed(4)}&lamax=${bb.lamax.toFixed(4)}&lomin=${bb.lomin.toFixed(4)}&lomax=${bb.lomax.toFixed(4)}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8e3) });
    if (!res.ok) throw new Error(`OpenSky ${res.status}`);
    const json = await res.json();
    return {
      rawJson: JSON.stringify(json),
      coords: { lat, lon },
      radiusKm,
      fetchedAt: Date.now()
    };
  } catch {
    const demoStates = generateDemoAircraft(lat, lon);
    return {
      rawJson: JSON.stringify({ states: demoStates, time: Date.now() / 1e3 }),
      coords: { lat, lon },
      radiusKm,
      fetchedAt: Date.now()
    };
  }
}
function generateDemoAircraft(lat, lon) {
  const demo = [
    [
      "a1b2c3",
      "KQ101   ",
      "Kenya",
      0,
      0,
      lon + 0.8,
      lat + 0.5,
      10972,
      false,
      238,
      125,
      -2.1,
      null,
      "1200",
      "3",
      0
    ],
    [
      "d4e5f6",
      "ET312   ",
      "Ethiopia",
      0,
      0,
      lon - 1.2,
      lat + 1.1,
      11582,
      false,
      218,
      295,
      0,
      null,
      "2300",
      "3",
      0
    ],
    [
      "g7h8i9",
      "QR742   ",
      "Qatar",
      0,
      0,
      lon + 1.8,
      lat - 0.3,
      12192,
      false,
      244,
      78,
      1.2,
      null,
      "4500",
      "3",
      0
    ],
    [
      "j0k1l2",
      "EK728   ",
      "UAE",
      0,
      0,
      lon - 0.5,
      lat - 1.4,
      11277,
      false,
      227,
      212,
      -1.5,
      null,
      "5600",
      "3",
      0
    ],
    [
      "m3n4o5",
      "TK608   ",
      "Turkey",
      0,
      0,
      lon + 0.3,
      lat + 2.1,
      9753,
      false,
      185,
      340,
      3.8,
      null,
      "6700",
      "3",
      0
    ]
  ];
  return demo;
}
function parseAircraft(data) {
  try {
    const raw = JSON.parse(data.rawJson);
    if (!raw.states) return [];
    return raw.states.map((s) => {
      const acLat = typeof s[6] === "number" ? s[6] : null;
      const acLon = typeof s[5] === "number" ? s[5] : null;
      const dist = acLat !== null && acLon !== null ? haversineKm$1(data.coords.lat, data.coords.lon, acLat, acLon) : null;
      const rawSpeed = typeof s[9] === "number" ? s[9] : null;
      return {
        icao24: typeof s[0] === "string" ? s[0] : "",
        callsign: typeof s[1] === "string" ? s[1].trim() : "UNKNOWN",
        originCountry: typeof s[2] === "string" ? s[2] : "",
        lon: acLon,
        lat: acLat,
        altitudeM: typeof s[7] === "number" ? s[7] : null,
        groundSpeedKmh: rawSpeed !== null ? Math.round(rawSpeed * 3.6) : null,
        trackDeg: typeof s[10] === "number" ? s[10] : null,
        verticalRateMs: typeof s[11] === "number" ? s[11] : null,
        onGround: typeof s[8] === "boolean" ? s[8] : false,
        distanceKm: dist !== null ? Math.round(dist * 10) / 10 : null
      };
    }).filter((a) => !a.onGround).sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999)).slice(0, 20);
  } catch {
    return [];
  }
}
function useAircraft(lat, lon, radiusKm = DEFAULT_RADIUS_KM) {
  var _a2;
  const enabled = lat !== null && lon !== null;
  const query = useQuery({
    queryKey: ["aircraft", lat, lon, radiusKm],
    queryFn: () => fetchAircraftFromOpenSky(lat, lon, radiusKm),
    enabled,
    refetchInterval: REFRESH_INTERVAL_MS$1,
    staleTime: REFRESH_INTERVAL_MS$1
  });
  const aircraft = query.data ? parseAircraft(query.data) : [];
  return {
    data: query.data ?? null,
    aircraft,
    count: aircraft.length,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    lastUpdated: ((_a2 = query.data) == null ? void 0 : _a2.fetchedAt) ?? null
  };
}
const GEOLOCATION_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 1e4,
  maximumAge: 0
};
function useGeolocation() {
  const [position, setPosition] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const watchIdRef = reactExports.useRef(null);
  const isSupported = typeof navigator !== "undefined" && "geolocation" in navigator;
  const onSuccess = reactExports.useCallback((pos) => {
    setPosition({
      lat: pos.coords.latitude,
      lon: pos.coords.longitude,
      altitude: pos.coords.altitude,
      accuracy: pos.coords.accuracy,
      heading: pos.coords.heading,
      speed: pos.coords.speed,
      timestamp: pos.timestamp
    });
    setError(null);
    setIsLoading(false);
  }, []);
  const onError = reactExports.useCallback((err) => {
    const messages = {
      [GeolocationPositionError.PERMISSION_DENIED]: "Location access denied. Please enable GPS permissions.",
      [GeolocationPositionError.POSITION_UNAVAILABLE]: "Position unavailable. Check device GPS.",
      [GeolocationPositionError.TIMEOUT]: "Location request timed out. Retrying…"
    };
    setError(messages[err.code] ?? "Unable to determine location.");
    setIsLoading(false);
  }, []);
  reactExports.useEffect(() => {
    if (!isSupported) {
      setError("Geolocation is not supported by this browser.");
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      onSuccess,
      onError,
      GEOLOCATION_OPTIONS
    );
    watchIdRef.current = navigator.geolocation.watchPosition(
      onSuccess,
      onError,
      GEOLOCATION_OPTIONS
    );
    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
    };
  }, [isSupported, onSuccess, onError]);
  return { position, error, isLoading, isSupported };
}
const KENYA_LANDMARKS = [
  {
    name: "Mount Kenya",
    type: "mountain",
    lat: -0.1521,
    lon: 37.3084,
    elevationM: 5199
  },
  {
    name: "Mount Kilimanjaro",
    type: "mountain",
    lat: -3.0674,
    lon: 37.3556,
    elevationM: 5895
  },
  {
    name: "Mount Elgon",
    type: "mountain",
    lat: 1.1358,
    lon: 34.5588,
    elevationM: 4321
  },
  {
    name: "Aberdare Range",
    type: "mountain",
    lat: -0.4,
    lon: 36.7,
    elevationM: 4001
  },
  {
    name: "Ol Doinyo Lengai",
    type: "mountain",
    lat: -2.7636,
    lon: 35.9019,
    elevationM: 2878
  },
  { name: "Lake Victoria", type: "lake", lat: -1, lon: 33 },
  { name: "Lake Turkana", type: "lake", lat: 3.5, lon: 36 },
  { name: "Lake Nakuru", type: "lake", lat: -0.3633, lon: 36.084 },
  { name: "Nairobi", type: "city", lat: -1.286389, lon: 36.817223 },
  { name: "Mombasa", type: "city", lat: -4.0435, lon: 39.6682 },
  { name: "Kisumu", type: "city", lat: -0.0917, lon: 34.768 },
  { name: "JKIA Airport", type: "airport", lat: -1.3192, lon: 36.9275 },
  {
    name: "Moi International Airport",
    type: "airport",
    lat: -4.0348,
    lon: 39.5942
  },
  { name: "Maasai Mara", type: "landmark", lat: -1.5, lon: 35.1667 },
  { name: "Amboseli", type: "landmark", lat: -2.6527, lon: 37.2606 },
  { name: "Tsavo East", type: "landmark", lat: -2.5, lon: 38.5 }
];
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function buildLocalContext(lat, lon) {
  const withDistance = KENYA_LANDMARKS.map((lm) => ({
    ...lm,
    distanceKm: Math.round(haversineKm(lat, lon, lm.lat, lm.lon) * 10) / 10
  }));
  return {
    coords: { lat, lon },
    landmarksJson: JSON.stringify(withDistance)
  };
}
function parseLocationContext(ctx) {
  try {
    const landmarks = JSON.parse(ctx.landmarksJson);
    return {
      coords: ctx.coords,
      landmarks: landmarks.sort((a, b) => a.distanceKm - b.distanceKm)
    };
  } catch {
    return { coords: ctx.coords, landmarks: [] };
  }
}
function useLocationContext(lat, lon) {
  const enabled = lat !== null && lon !== null;
  const query = useQuery({
    queryKey: [
      "locationContext",
      Math.round((lat ?? 0) * 100),
      Math.round((lon ?? 0) * 100)
    ],
    queryFn: () => buildLocalContext(lat, lon),
    enabled,
    staleTime: 6e4,
    refetchInterval: 6e4
  });
  const parsed = query.data ? parseLocationContext(query.data) : null;
  const nearbyMountains = (parsed == null ? void 0 : parsed.landmarks.filter((l) => l.type === "mountain").slice(0, 5)) ?? [];
  const nearbyAirports = (parsed == null ? void 0 : parsed.landmarks.filter((l) => l.type === "airport").slice(0, 3)) ?? [];
  const closestCity = (parsed == null ? void 0 : parsed.landmarks.find((l) => l.type === "city")) ?? null;
  return {
    data: query.data ?? null,
    parsed,
    nearbyMountains,
    nearbyAirports,
    closestCity,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error
  };
}
const REFRESH_INTERVAL_MS = 3e4;
async function fetchWeatherFromOpenMeteo(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,visibility,dew_point_2m&wind_speed_unit=kmh&timezone=Africa%2FNairobi`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Weather fetch failed: ${res.status}`);
  const json = await res.json();
  return {
    rawJson: JSON.stringify(json),
    coords: { lat, lon },
    fetchedAt: Date.now()
  };
}
function wmoDescription(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 9) return "Foggy";
  if (code <= 19) return "Drizzle";
  if (code <= 29) return "Rain";
  if (code <= 39) return "Snow";
  if (code <= 49) return "Fog";
  if (code <= 59) return "Drizzle";
  if (code <= 69) return "Rain";
  if (code <= 79) return "Snow";
  if (code <= 84) return "Rain showers";
  if (code <= 94) return "Snow showers";
  return "Thunderstorm";
}
function wmoIcon(code) {
  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 9) return "🌫️";
  if (code <= 49) return "🌧️";
  if (code <= 69) return "🌨️";
  if (code <= 84) return "🌦️";
  return "⛈️";
}
function parseWeather(data) {
  try {
    const raw = JSON.parse(data.rawJson);
    const c = raw.current ?? {};
    const code = c.weather_code ?? 0;
    return {
      tempC: c.temperature_2m ?? 0,
      humidity: c.relative_humidity_2m ?? 0,
      pressureHpa: c.surface_pressure ?? 1013,
      windSpeedKmh: c.wind_speed_10m ?? 0,
      windDeg: c.wind_direction_10m ?? 0,
      description: wmoDescription(code),
      icon: wmoIcon(code),
      feelsLikeC: c.apparent_temperature ?? 0,
      visibilityKm: (c.visibility ?? 1e4) / 1e3,
      dewPointC: c.dew_point_2m ?? 0
    };
  } catch {
    return null;
  }
}
function useWeather(lat, lon) {
  var _a2;
  const enabled = lat !== null && lon !== null;
  const query = useQuery({
    queryKey: ["weather", lat, lon],
    queryFn: () => fetchWeatherFromOpenMeteo(lat, lon),
    enabled,
    refetchInterval: REFRESH_INTERVAL_MS,
    staleTime: REFRESH_INTERVAL_MS
  });
  const parsed = query.data ? parseWeather(query.data) : null;
  return {
    data: query.data ?? null,
    parsed,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    lastUpdated: ((_a2 = query.data) == null ? void 0 : _a2.fetchedAt) ?? null
  };
}
const MapView = reactExports.lazy(
  () => __vitePreload(() => import("./MapView-BqmsMz9m.js"), true ? __vite__mapDeps([0,1,2,3]) : void 0).then((m) => ({ default: m.MapView }))
);
const DEFAULT_LAT = -1.2921;
const DEFAULT_LON = 36.8219;
function RefreshIndicator({
  lastUpdated,
  intervalMs
}) {
  const [countdown, setCountdown] = reactExports.useState(intervalMs / 1e3);
  const [isRefreshing, setIsRefreshing] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const id = setInterval(() => {
      if (lastUpdated === null) return;
      const elapsed = (Date.now() - lastUpdated) / 1e3;
      const remaining = Math.max(0, intervalMs / 1e3 - elapsed);
      setCountdown(Math.ceil(remaining));
      setIsRefreshing(remaining < 1);
    }, 500);
    return () => clearInterval(id);
  }, [lastUpdated, intervalMs]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-2 px-2 py-1 rounded border border-border/50 bg-background/50",
      "data-ocid": "refresh-indicator",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          RefreshCw,
          {
            className: cn(
              "h-3 w-3 text-muted-foreground",
              isRefreshing && "animate-spin"
            ),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground tabular-nums", children: lastUpdated ? `Refresh in ${countdown}s` : "Awaiting data…" })
      ]
    }
  );
}
function WarningsPanel({
  lat,
  lon
}) {
  const { aircraft } = useAircraft(lat, lon);
  const { parsed: weather } = useWeather(lat, lon);
  const lowAltAircraft = aircraft.filter(
    (a) => a.altitudeM !== null && a.altitudeM < 3e3
  );
  const warnings = [];
  if (lowAltAircraft.length > 0) {
    warnings.push({
      level: "warn",
      msg: `${lowAltAircraft.length} aircraft below 3,000 m nearby`
    });
  }
  if (weather && weather.windSpeedKmh > 40) {
    warnings.push({
      level: "warn",
      msg: `High winds: ${Math.round(weather.windSpeedKmh)} km/h`
    });
  }
  if (weather && weather.visibilityKm < 5) {
    warnings.push({
      level: "warn",
      msg: `Reduced visibility: ${weather.visibilityKm.toFixed(1)} km`
    });
  }
  if (warnings.length === 0) {
    warnings.push({ level: "info", msg: "No active weather warnings" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg border border-border bg-card shadow-instrument p-3",
      "data-ocid": "warnings-panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TriangleAlert,
            {
              className: "h-3.5 w-3.5 text-destructive",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground", children: "Warnings" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: warnings.map(({ level, msg }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "flex items-start gap-2 rounded px-2.5 py-2",
              level === "warn" ? "bg-destructive/10 border border-destructive/20" : "bg-muted/30 border border-border/50"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "mt-1 h-1.5 w-1.5 shrink-0 rounded-full",
                    level === "warn" ? "bg-destructive" : "bg-muted-foreground"
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "font-mono text-xs",
                    level === "warn" ? "text-destructive/90" : "text-muted-foreground"
                  ),
                  children: msg
                }
              )
            ]
          },
          `w-${msg.slice(0, 20)}`
        )) }),
        weather && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-2.5 border-t border-border/50 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Thermometer,
            {
              className: "h-3 w-3 text-muted-foreground shrink-0",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: "Dew point" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-foreground ml-auto tabular-nums", children: [
            Math.round(weather.dewPointC),
            "°C"
          ] })
        ] })
      ]
    }
  );
}
function Dashboard() {
  var _a2, _b, _c, _d;
  const geo = useGeolocation();
  const lat = ((_a2 = geo.position) == null ? void 0 : _a2.lat) ?? DEFAULT_LAT;
  const lon = ((_b = geo.position) == null ? void 0 : _b.lon) ?? DEFAULT_LON;
  const altitudeM = ((_c = geo.position) == null ? void 0 : _c.altitude) ?? null;
  const weather = useWeather(lat, lon);
  const aircraft = useAircraft(lat, lon, 250);
  const locationCtx = useLocationContext(lat, lon);
  const landmarks = ((_d = locationCtx.parsed) == null ? void 0 : _d.landmarks) ?? [];
  const mountains = locationCtx.nearbyMountains;
  const gpsActive = geo.position !== null && !geo.error;
  const adsbActive = aircraft.count > 0 || aircraft.lastUpdated !== null && !aircraft.isError;
  const wxActive = weather.parsed !== null && !weather.isError;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { gpsActive, adsbActive, wxActive, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0", "data-ocid": "dashboard", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 px-4 py-1.5 border-b border-border/40 bg-muted/20 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "h-1.5 w-1.5 rounded-full",
                geo.isLoading ? "bg-muted-foreground/40" : geo.error ? "bg-destructive" : "bg-chart-3 pulse-dot"
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: geo.isLoading ? "Acquiring GPS…" : geo.error ? "GPS Error" : `${lat.toFixed(4)}°, ${lon.toFixed(4)}°` })
        ] }),
        aircraft.count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border/60 hidden sm:inline", children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-aircraft uppercase tracking-widest hidden sm:inline", children: [
            aircraft.count,
            " aircraft tracked"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RefreshIndicator,
        {
          lastUpdated: weather.lastUpdated,
          intervalMs: 3e4
        }
      )
    ] }),
    geo.error && !geo.isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ErrorState,
      {
        variant: "banner",
        title: "GPS Unavailable",
        message: `${geo.error} Showing default Nairobi position.`,
        className: "mx-4 mt-3"
      }
    ),
    geo.isLoading && !geo.position && /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingState,
      {
        variant: "radar",
        message: "Acquiring GPS position…",
        className: "h-[40vh]"
      }
    ),
    (!geo.isLoading || geo.position) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 md:p-4 space-y-3 md:space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          WeatherCard,
          {
            parsed: weather.parsed,
            isLoading: weather.isLoading,
            isError: weather.isError,
            lastUpdated: weather.lastUpdated
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          LocationCard,
          {
            position: geo.position,
            isLoading: geo.isLoading,
            error: geo.error
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AltitudeDisplay,
          {
            altitudeM,
            isLoading: geo.isLoading && !geo.position
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        reactExports.Suspense,
        {
          fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-lg border border-border bg-card flex items-center justify-center",
              style: { height: "440px" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { variant: "radar", message: "Loading map…" })
            }
          ),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            MapView,
            {
              lat,
              lon,
              aircraft: aircraft.aircraft,
              landmarks
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          AircraftPanel,
          {
            aircraft: aircraft.aircraft,
            count: aircraft.count,
            isLoading: aircraft.isLoading,
            isError: aircraft.isError,
            lastUpdated: aircraft.lastUpdated
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MountainPanel,
            {
              mountains,
              isLoading: locationCtx.isLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(WarningsPanel, { lat, lon })
        ] })
      ] })
    ] })
  ] }) });
}
export {
  Dashboard as default
};
