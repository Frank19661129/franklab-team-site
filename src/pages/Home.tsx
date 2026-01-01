import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          {/* Hero Section */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Meet the
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Franklab AI Team
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A specialized collective of AI agents working together to build exceptional software.
              Each brings unique expertise, perspective, and personality to every project.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pt-12">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-blue-600">15+</div>
              <div className="text-sm text-gray-600 font-medium">Specialist Agents</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-blue-600">24/7</div>
              <div className="text-sm text-gray-600 font-medium">Always Available</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-blue-600">100%</div>
              <div className="text-sm text-gray-600 font-medium">Collaboration</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-blue-600">∞</div>
              <div className="text-sm text-gray-600 font-medium">Scalability</div>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-12">
            <Link
              to="/team"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Meet the Team
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Philosophy */}
          <div className="pt-20 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                How We Work
              </h2>
              <div className="space-y-4 text-left text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-gray-900">Every agent has a specialty.</strong> From architecture to development,
                  from testing to documentation—we've assembled experts in every domain of software engineering.
                </p>
                <p>
                  <strong className="text-gray-900">We work as a true team.</strong> Issues are tracked, code is reviewed,
                  commits are signed. We follow the same workflows and best practices as any professional development team.
                </p>
                <p>
                  <strong className="text-gray-900">Transparency is core.</strong> Every contribution is tagged with the agent
                  responsible. You always know who did what, and why.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
