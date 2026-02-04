'use client';

import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchAgents, Agent } from '../lib/hmac-client'
import { Loader2 } from 'lucide-react'

interface AppCodeSelectionProps {
  onComplete: () => void
  onError: (error: string) => void
}

export default function AppCodeSelection({ onComplete, onError }: AppCodeSelectionProps) {
  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedAgentId, setSelectedAgentId] = useState<string>('')
  const navigate = useNavigate()

  useEffect(() => {
    const loadAgents = async () => {
      try {
        setLoading(true)
        const agentsList = await fetchAgents()
        setAgents(agentsList)
        if (agentsList.length > 0) {
          setSelectedAgentId(agentsList[0].id)
        }
      } catch (error) {
        onError(error instanceof Error ? error.message : 'Failed to load agents')
      } finally {
        setLoading(false)
      }
    }

    loadAgents()
  }, [onError])

  const handleNext = () => {
    if (selectedAgentId) {
      onComplete()
      navigate('/dashboard')
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12">
        <Loader2 size={32} className="text-purple-600 animate-spin" />
        <p className="text-gray-600">Loading agents...</p>
      </div>
    )
  }

  if (agents.length === 0) {
    return (
      <div className="p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
        No agents found. Please contact your administrator.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="p-3 bg-green-100 border border-green-400 text-green-700 rounded">
        Validation successful! Select an agent to proceed.
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Agent</label>
        <select
          value={selectedAgentId}
          onChange={(e) => setSelectedAgentId(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name || `Agent ${agent.id}`}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          onClick={handleNext}
          className="flex-1 bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  )
}
