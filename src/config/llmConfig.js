export const DEFAULT_OPENAI_MODEL = 'gpt-6.2-astra'

export function getAnthropicModelForTask(task, env = {}) {
  const normalizedTask = String(task || '').toUpperCase()
  if (env[`ANTHROPIC_MODEL_${normalizedTask}`]) return env[`ANTHROPIC_MODEL_${normalizedTask}`]
  if (env.ANTHROPIC_MODEL) return env.ANTHROPIC_MODEL
  const taskSpecificKey = `VITE_ANTHROPIC_MODEL_${normalizedTask}`

  if (env[taskSpecificKey]) {
    return env[taskSpecificKey]
  }

  if (env.VITE_ANTHROPIC_MODEL) {
    return env.VITE_ANTHROPIC_MODEL
  }

  return 'claude-fable-5-2'
}
