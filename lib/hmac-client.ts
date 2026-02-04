export interface HmacRequestOptions {
  endpoint: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: Record<string, any>
}

export async function makeHmacRequest<T>(options: HmacRequestOptions): Promise<T> {
  try {
    const response = await fetch('/api/hmac-request', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        endpoint: options.endpoint,
        method: options.method || 'GET',
        body: options.body,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'HMAC request failed')
    }

    return data as T
  } catch (error) {
    throw error instanceof Error ? error : new Error('An error occurred')
  }
}

export interface Agent {
  id: string
  name: string
  description?: string
  [key: string]: any
}

export interface AgentsResponse {
  agents: Agent[]
  [key: string]: any
}

export async function fetchAgents(): Promise<Agent[]> {
  try {
    const response = await makeHmacRequest<AgentsResponse>({
      endpoint: '/list-agents',
      method: 'GET',
    })
    return response.agents || []
  } catch (error) {
    console.error('[v0] Error fetching agents:', error)
    throw error
  }
}
