import { Link } from 'react-router-dom';
import type { Agent } from '../types/Agent';

interface AgentCardProps {
  agent: Agent;
}

export default function AgentCard({ agent }: AgentCardProps) {
  return (
    <Link
      to={`/team/${agent.id}`}
      className="group block bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200"
    >
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
        <img
          src={agent.avatar}
          alt={agent.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            {agent.name}
          </h3>
        </div>

        <p className="text-sm font-medium text-blue-600 mb-3">
          {agent.role}
        </p>

        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
          {agent.shortBio}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {agent.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
