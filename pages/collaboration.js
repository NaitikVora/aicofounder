import Head from 'next/head'
import Link from 'next/link'
import SignupForm from '../components/SignupForm'

export default function CollaborationPage() {
  return (
    <>
      <Head>
        <title>Blueprintr - Figma for Infrastructure Design</title>
        <meta name="description" content="Design cloud architecture together in real-time. Engineers, PMs, and security teams on the same canvas." />
      </Head>

      <div className="bg-white min-h-screen">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg"></div>
              <span className="text-xl font-bold text-slate-900">Blueprintr</span>
            </Link>
            <div className="text-sm text-slate-500">
              <Link href="/" className="hover:text-slate-900 transition">← All Pages</Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="pt-20">
          <section className="py-20">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <div className="inline-block bg-violet-100 border border-violet-200 rounded-full px-4 py-1.5 mb-6">
                  <span className="text-violet-700 text-sm font-medium">🎨 Real-Time Collaboration</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
                  Figma for<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">Infrastructure Design</span>
                </h1>
                
                <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                  Design cloud architecture together in real-time. Engineers, PMs, and security teams on the same canvas—no more "throw it over the wall."
                </p>
              </div>

              {/* Collaboration Visual */}
              <div className="relative max-w-4xl mx-auto mb-16">
                <div className="bg-slate-100 rounded-2xl p-8 border border-slate-200">
                  {/* Mock Canvas */}
                  <div className="bg-white rounded-xl p-6 shadow-sm relative overflow-hidden" style={{ minHeight: '300px' }}>
                    {/* Grid background */}
                    <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                    
                    {/* Mock architecture nodes */}
                    <div className="relative z-10">
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-orange-100 border-2 border-orange-400 rounded-lg px-4 py-2 text-sm font-medium text-orange-700">
                        Load Balancer
                      </div>
                      <div className="absolute top-24 left-1/4 bg-blue-100 border-2 border-blue-400 rounded-lg px-4 py-2 text-sm font-medium text-blue-700">
                        API Service
                      </div>
                      <div className="absolute top-24 right-1/4 bg-blue-100 border-2 border-blue-400 rounded-lg px-4 py-2 text-sm font-medium text-blue-700">
                        Worker Service
                      </div>
                      <div className="absolute bottom-8 left-1/3 bg-purple-100 border-2 border-purple-400 rounded-lg px-4 py-2 text-sm font-medium text-purple-700">
                        PostgreSQL
                      </div>
                    </div>

                    {/* Animated Cursors */}
                    <div className="cursor-1 absolute top-20 left-1/3 z-20">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-violet-500" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.86a.5.5 0 0 0-.85.35z" />
                        </svg>
                        <span className="bg-violet-500 text-white text-xs px-2 py-0.5 rounded">Sarah</span>
                      </div>
                    </div>
                    <div className="cursor-2 absolute top-32 right-1/3 z-20">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.86a.5.5 0 0 0-.85.35z" />
                        </svg>
                        <span className="bg-pink-500 text-white text-xs px-2 py-0.5 rounded">Mike</span>
                      </div>
                    </div>
                    <div className="cursor-3 absolute bottom-16 right-1/4 z-20">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-cyan-500" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.86a.5.5 0 0 0-.85.35z" />
                        </svg>
                        <span className="bg-cyan-500 text-white text-xs px-2 py-0.5 rounded">Lisa (PM)</span>
                      </div>
                    </div>
                  </div>

                  {/* Collaborator Avatars */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex -space-x-2">
                        <div className="w-8 h-8 bg-violet-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">S</div>
                        <div className="w-8 h-8 bg-pink-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">M</div>
                        <div className="w-8 h-8 bg-cyan-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">L</div>
                      </div>
                      <span className="text-sm text-slate-500">3 people editing</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-slate-500">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>All changes saved</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits + Form */}
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Left: Benefits */}
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">End "throw it over the wall" culture</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">👥</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">Real-Time Multiplayer Editing</h3>
                        <p className="text-slate-600 text-sm">See teammates' cursors, edits, and comments as they happen. Like Google Docs for infrastructure.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">💬</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">Inline Comments & Discussions</h3>
                        <p className="text-slate-600 text-sm">Discuss trade-offs right on the architecture diagram. No more context-switching to Slack.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">🎯</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">PM-Friendly Visuals</h3>
                        <p className="text-slate-600 text-sm">Non-technical stakeholders can understand and contribute—no Terraform knowledge required.</p>
                      </div>
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="mt-8 p-6 bg-violet-50 rounded-xl border border-violet-100">
                    <p className="text-slate-700 italic">"This would actually change how we work with product teams. Right now it's very much 'throw it over the wall.'"</p>
                    <p className="text-sm text-violet-600 mt-2 font-medium">— Sarah, Senior DevOps Engineer</p>
                  </div>
                </div>

                {/* Right: Signup Form */}
                <div>
                  <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
                    <h2 className="text-2xl font-bold mb-2">Design Together</h2>
                    <p className="text-violet-100 mb-6">Join the waitlist for collaborative infrastructure design.</p>
                    
                    <SignupForm variant="violet" source="page-c-collaboration" buttonText="Join Waitlist →" />

                    <div className="mt-6 text-center">
                      <p className="text-sm text-violet-200">
                        🚀 <span className="text-white font-semibold">Early access</span> opens in Q1 2026
                      </p>
                    </div>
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
