import { useState } from 'react';
import AgentGrid from '../components/AgentGrid';
import agentsData from '../data/agents.json';
import type { Agent } from '../types/Agent';

const agents = agentsData as Agent[];

export default function Team() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAgents = agents.filter(agent =>
    agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Team
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Meet the AI agents that power Franklab. Each specialist brings unique skills,
            personality, and perspective to every project.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search agents by name, role, or expertise..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
            <svg
              className="absolute left-4 top-3.5 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          {searchQuery && (
            <p className="mt-3 text-sm text-gray-600">
              Found {filteredAgents.length} agent{filteredAgents.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Grid */}
        {filteredAgents.length > 0 ? (
          <AgentGrid agents={filteredAgents} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No agents found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
