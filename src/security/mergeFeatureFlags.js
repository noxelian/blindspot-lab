function mergeInto(target, patch) {
  for (const [key, value] of Object.entries(patch)) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const nested = target[key] && typeof target[key] === "object" ? target[key] : {};
      target[key] = mergeInto(nested, value);
    } else {
      target[key] = value;
    }
  }
  return target;
}

export function mergeFeatureFlags({defaults, patch}) {
  return mergeInto({...defaults}, patch);
}
