import { useParams, Link, Navigate } from 'react-router-dom';
import agentsData from '../data/agents.json';
import type { Agent } from '../types/Agent';

const agents = agentsData as Agent[];

export default function AgentDetail() {
  const { id } = useParams<{ id: string }>();
  const agent = agents.find(a => a.id === id);

  if (!agent) {
    return <Navigate to="/team" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link
          to="/team"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium mb-8 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Team
        </Link>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="md:flex">
            {/* Avatar Section */}
            <div className="md:w-2/5 bg-gradient-to-br from-blue-50 to-indigo-100">
              <div className="aspect-square md:aspect-auto md:h-full flex items-center justify-center p-8">
                <img
                  src={agent.avatar}
                  alt={agent.name}
                  className="w-full max-w-sm h-auto object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            {/* Info Section */}
            <div className="md:w-3/5 p-8 md:p-12">
              <div className="space-y-6">
                {/* Header */}
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    {agent.name}
                  </h1>
                  <p className="text-xl font-medium text-blue-600">
                    {agent.role}
                  </p>
                </div>

                {/* Bio */}
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    {agent.longBio}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {agent.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-sm font-medium bg-blue-50 text-blue-700 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Specialties Section */}
          <div className="border-t border-gray-100 bg-gray-50 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Specialties & Expertise
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {agent.specialties.map((specialty, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100"
                >
                  <svg
                    className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700 leading-snug">
                    {specialty}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Collaboration CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Want to see how {agent.name} and the rest of the team collaborate?
          </p>
          <Link
            to="/team"
            className="inline-flex items-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Explore All Agents
          </Link>
        </div>
      </div>
    </div>
  );
}
