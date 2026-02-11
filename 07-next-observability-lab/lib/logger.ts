type LogLevel = 'info' | 'warn' | 'error';

export function log(level: LogLevel, message: string, context: Record<string, unknown> = {}) {
  // Log estruturado em JSON facilita filtro/agregacao em ferramentas de observabilidade.
  const payload = {
    level,
    message,
    context,
    timestamp: new Date().toISOString()
  };

  console.log(JSON.stringify(payload));
}
