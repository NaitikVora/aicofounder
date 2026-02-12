import Head from 'next/head'
import Link from 'next/link'
import SignupForm from '../components/SignupForm'

export default function AIPage() {
  return (
    <>
      <Head>
        <title>Blueprintr - AI That Knows Your Infrastructure Patterns</title>
        <meta name="description" content="Not just another GPT wrapper. Domain-specific AI agents learn YOUR organization's patterns to generate architecture that fits." />
      </Head>

      <div className="bg-slate-950 text-white min-h-screen">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-indigo-500/20">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-violet-500 rounded-lg"></div>
              <span className="text-xl font-bold">Blueprintr</span>
            </Link>
            <div className="text-sm text-indigo-400">
              <Link href="/" className="hover:text-white transition">← All Pages</Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="pt-20">
          <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 py-20 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-20 left-20 w-64 h-64 bg-indigo-500 rounded-full filter blur-3xl"></div>
              <div className="absolute bottom-20 right-20 w-80 h-80 bg-violet-500 rounded-full filter blur-3xl"></div>
            </div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
              <div className="text-center mb-16">
                <div className="inline-flex items-center space-x-2 bg-indigo-500/20 border border-indigo-400/30 rounded-full px-4 py-1.5 mb-6">
                  <div className="relative">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
                    <div className="absolute inset-0 w-2 h-2 bg-indigo-400 rounded-full pulse-ring"></div>
                  </div>
                  <span className="text-indigo-300 text-sm font-medium">AI-Powered Architecture</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                  AI That Knows Your<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400">Infrastructure Patterns</span>
                </h1>
                
                <p className="text-xl text-indigo-200 max-w-2xl mx-auto">
                  Not just another GPT wrapper. Domain-specific AI agents learn YOUR organization's existing patterns, policies, and decisions to generate architecture that actually fits.
                </p>
              </div>

              {/* AI Demo */}
              <div className="max-w-4xl mx-auto mb-16">
                <div className="bg-slate-900/80 rounded-2xl border border-indigo-500/30 overflow-hidden shadow-2xl" style={{ boxShadow: '0 0 60px rgba(99, 102, 241, 0.3)' }}>
                  {/* Terminal Header */}
                  <div className="flex items-center space-x-2 px-4 py-3 bg-slate-800/50 border-b border-indigo-500/20">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="ml-4 text-sm text-indigo-300">Blueprintr AI</span>
                  </div>

                  {/* Chat Interface */}
                  <div className="p-6 space-y-4">
                    {/* User Message */}
                    <div className="flex justify-end">
                      <div className="bg-indigo-600 rounded-2xl rounded-tr-sm px-4 py-3 max-w-md">
                        <p className="text-sm">I need a microservice handling 10K RPS with PostgreSQL and Redis caching</p>
                      </div>
                    </div>

                    {/* AI Response */}
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-sm">🤖</span>
                      </div>
                      <div className="bg-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 max-w-lg border border-indigo-500/20">
                        <p className="text-sm text-indigo-100 mb-3">Based on your organization's patterns, I recommend:</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center space-x-2 text-indigo-300">
                            <span className="text-green-400">✓</span>
                            <span>ECS Fargate (matches your order-service pattern)</span>
                          </div>
                          <div className="flex items-center space-x-2 text-indigo-300">
                            <span className="text-green-400">✓</span>
                            <span>db.r5.large PostgreSQL (per DR-0023)</span>
                          </div>
                          <div className="flex items-center space-x-2 text-indigo-300">
                            <span className="text-green-400">✓</span>
                            <span>ElastiCache cluster (your standard VPC)</span>
                          </div>
                        </div>
                        <p className="text-xs text-indigo-400 mt-3">💡 Confidence: 94% based on 3 similar past deployments</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits + Form */}
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Left: How AI Works */}
                <div>
                  <h2 className="text-2xl font-bold mb-6">Not Generic AI. <span className="text-indigo-400">YOUR AI.</span></h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 p-4 bg-slate-800/50 rounded-xl border border-indigo-500/20">
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">📚</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">Learns Your Org's Knowledge</h3>
                        <p className="text-indigo-200 text-sm">Connects to GitHub, Confluence, ADRs, and runbooks. Understands WHY you built things the way you did.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 p-4 bg-slate-800/50 rounded-xl border border-indigo-500/20">
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">🧠</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">Domain-Specific Agents</h3>
                        <p className="text-indigo-200 text-sm">Specialized AI for security, networking, compute, and databases. Not one model trying to do everything.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 p-4 bg-slate-800/50 rounded-xl border border-indigo-500/20">
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">📝</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">Cites Its Sources</h3>
                        <p className="text-indigo-200 text-sm">Every recommendation links back to YOUR existing code and decisions. Full traceability, no hallucinations.</p>
                      </div>
                    </div>
                  </div>

                  {/* Comparison */}
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/20">
                      <h4 className="font-semibold text-red-400 mb-2">❌ Generic AI</h4>
                      <ul className="text-sm text-red-300 space-y-1">
                        <li>• Generic AWS best practices</li>
                        <li>• Hallucinated configs</li>
                        <li>• No org context</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/20">
                      <h4 className="font-semibold text-green-400 mb-2">✓ Blueprintr AI</h4>
                      <ul className="text-sm text-green-300 space-y-1">
                        <li>• YOUR patterns & policies</li>
                        <li>• Cited recommendations</li>
                        <li>• Learns from your history</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right: Signup Form */}
                <div>
                  <div className="bg-slate-800/80 rounded-2xl p-8 border border-indigo-500/30" style={{ boxShadow: '0 0 60px rgba(99, 102, 241, 0.2)' }}>
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold">Get AI-Powered Design</h2>
                      <p className="text-indigo-300 mt-2">Early access to organization-aware AI architecture.</p>
                    </div>
                    
                    <SignupForm variant="indigo" source="page-d-ai" buttonText="Request Early Access →" />

                    <p className="text-xs text-indigo-400 mt-4 text-center">
                      🔒 Your data stays private. AI learns locally.
                    </p>
                  </div>

                  {/* Tech Stack Badge */}
                  <div className="mt-6 p-4 bg-slate-800/50 rounded-xl border border-indigo-500/20 text-center">
                    <p className="text-sm text-indigo-300">
                      Powered by <span className="text-white font-semibold">Claude</span> + <span className="text-white font-semibold">LangGraph</span> + <span className="text-white font-semibold">RAG</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
