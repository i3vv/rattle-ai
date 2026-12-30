export async function load(url, context, defaultLoad) {
  if (url.endsWith('.json')) {
    return defaultLoad(url, { ...context, importAttributes: { type: 'json' } });
  }
  return defaultLoad(url, context);
}
