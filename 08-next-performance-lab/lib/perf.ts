export async function wait(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getSlowData() {
  await wait(1200);
  return {
    generatedAt: new Date().toISOString(),
    payload: ['cache', 'streaming', 'hydration']
  };
}
