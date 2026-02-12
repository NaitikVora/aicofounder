import Head from 'next/head'
import Link from 'next/link'

const landingPages = [
  {
    id: 'speed',
    path: '/speed',
    title: 'Speed / Time Savings',
    headline: 'Design Infrastructure in Hours, Not Weeks',
    target: 'Platform Engineers',
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-slate-900',
    description: 'Tests messaging around 10x faster design, skipping whiteboarding, unblocking dev teams'
  },
  {
    id: 'cost',
    path: '/cost',
    title: 'Cost Savings',
    headline: 'Stop Wasting 32% of Your Cloud Budget',
    target: 'FinOps / Engineering Managers',
    color: 'from-emerald-500 to-green-500',
    bgColor: 'bg-emerald-900',
    description: 'Tests messaging around $200B+ waste, right-sized architecture, pre-deployment cost estimation'
  },
  {
    id: 'collaboration',
    path: '/collaboration',
    title: 'Collaboration',
    headline: 'Figma for Infrastructure Design',
    target: 'Engineering Teams',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-900',
    description: 'Tests messaging around real-time editing, inline comments, PM-friendly visuals'
  },
  {
    id: 'ai',
    path: '/ai',
    title: 'AI / Intelligence',
    headline: 'AI That Knows Your Infrastructure Patterns',
    target: 'Technical Architects',
    color: 'from-indigo-500 to-violet-500',
    bgColor: 'bg-indigo-950',
    description: 'Tests messaging around org-specific AI, domain agents, cited recommendations'
  },
  {
    id: 'onboarding',
    path: '/onboarding',
    title: 'Onboarding / Knowledge',
    headline: 'Onboard Engineers in Days, Not Weeks',
    target: 'Engineering Managers',
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-900',
    description: 'Tests messaging around visual maps, auto-generated ADRs, knowledge transfer'
  }
]

export default function Home() {
  return (
    <>
      <Head>
        <title>Blueprintr - Landing Page A/B Test Dashboard</title>
        <meta name="description" content="A/B test different value propositions for Blueprintr" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-slate-950 text-white">
        {/* Header */}
        <header className="border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-xl"></div>
              <div>
                <h1 className="text-2xl font-bold">Blueprintr</h1>
                <p className="text-sm text-slate-400">Landing Page A/B Test Suite</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard */}
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4">5 Landing Page Variants</h2>
            <p className="text-slate-400 max-w-2xl">
              Each page tests a different value proposition to validate which messaging resonates best 
              with potential users. Click any card to view the full landing page.
            </p>
          </div>

          {/* Landing Page Cards */}
          <div className="grid gap-6">
            {landingPages.map((page, index) => (
              <Link href={page.path} key={page.id}>
                <div className="group bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-slate-700 transition cursor-pointer">
                  <div className="flex flex-col md:flex-row">
                    {/* Color Bar */}
                    <div className={`w-full md:w-2 h-2 md:h-auto bg-gradient-to-r ${page.color}`}></div>
                    
                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="text-xs font-bold bg-slate-800 px-2 py-1 rounded">
                              PAGE {String.fromCharCode(65 + index)}
                            </span>
                            <span className={`text-xs font-medium px-2 py-1 rounded bg-gradient-to-r ${page.color} text-white`}>
                              {page.title}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition">
                            "{page.headline}"
                          </h3>
                          <p className="text-slate-400 text-sm mb-3">{page.description}</p>
                          <div className="flex items-center space-x-4 text-xs text-slate-500">
                            <span>🎯 Target: <span className="text-slate-300">{page.target}</span></span>
                          </div>
                        </div>
                        
                        {/* Preview & CTA */}
                        <div className="flex items-center space-x-4">
                          <div className={`hidden lg:block w-48 h-28 ${page.bgColor} rounded-lg overflow-hidden opacity-60 group-hover:opacity-100 transition`}>
                            <div className="w-full h-full flex items-center justify-center text-xs text-white/50">
                              Preview
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 text-teal-400 group-hover:text-teal-300">
                            <span className="font-medium">View Page</span>
                            <svg className="w-5 h-5 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Instructions */}
          <div className="mt-12 p-6 bg-slate-900 rounded-2xl border border-slate-800">
            <h3 className="text-lg font-bold mb-4">📊 A/B Testing Instructions</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-400">
              <div>
                <h4 className="font-semibold text-white mb-2">Setup</h4>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Deploy to Vercel (just push to GitHub)</li>
                  <li>Each page is at <code className="bg-slate-800 px-1 rounded">/speed</code>, <code className="bg-slate-800 px-1 rounded">/cost</code>, etc.</li>
                  <li>Connect analytics (Vercel Analytics, Mixpanel, etc.)</li>
                  <li>Use UTM parameters or split traffic evenly</li>
                </ol>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Tracking</h4>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Form submissions log to console (add your backend)</li>
                  <li>Track: page views, form submissions, conversion rate</li>
                  <li>Run for 2-4 weeks for statistical significance</li>
                  <li>Winner = highest conversion rate</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Quick Stats Summary */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
            {landingPages.map((page, index) => (
              <div key={page.id} className="bg-slate-900 rounded-xl p-4 border border-slate-800 text-center">
                <div className={`text-2xl font-bold bg-gradient-to-r ${page.color} bg-clip-text text-transparent`}>
                  {String.fromCharCode(65 + index)}
                </div>
                <div className="text-xs text-slate-500 mt-1">{page.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-800 mt-12">
          <div className="max-w-6xl mx-auto px-6 py-6 text-center text-sm text-slate-500">
            Blueprintr A/B Test Suite • Ready for Vercel Deployment
          </div>
        </footer>
      </main>
    </>
  )
}
