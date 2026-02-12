import Head from 'next/head'
import Link from 'next/link'
import SignupForm from '../components/SignupForm'

export default function CostPage() {
  return (
    <>
      <Head>
        <title>Blueprintr - Stop Wasting 32% of Your Cloud Budget</title>
        <meta name="description" content="$200B+ is wasted on cloud infrastructure annually. Blueprintr designs right-sized architecture from day one." />
      </Head>

      <div className="bg-slate-50 min-h-screen">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg"></div>
              <span className="text-xl font-bold text-slate-900">Blueprintr</span>
            </Link>
            <div className="text-sm text-slate-500">
              <Link href="/" className="hover:text-slate-900 transition">← All Pages</Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="pt-20">
          {/* Top Section with Stats */}
          <section className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-green-600 text-white py-20">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-12">
                <div className="inline-block bg-white/20 border border-white/30 rounded-full px-4 py-1.5 mb-6">
                  <span className="text-emerald-100 text-sm font-medium">💰 For Engineering Leaders & FinOps</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                  Stop Wasting 32% of<br />Your Cloud Budget
                </h1>
                
                <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
                  $200B+ is wasted on cloud infrastructure annually. Blueprintr designs right-sized architecture from day one, so you never overprovision again.
                </p>
              </div>

              {/* Cost Stats */}
              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-center border border-white/20">
                  <div className="text-4xl font-bold text-white">$200B+</div>
                  <div className="text-emerald-200 mt-1">Wasted Annually</div>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-center border border-white/20">
                  <div className="text-4xl font-bold text-white">66%</div>
                  <div className="text-emerald-200 mt-1">Report Waste on Idle Resources</div>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-center border border-white/20">
                  <div className="text-4xl font-bold text-white">49%</div>
                  <div className="text-emerald-200 mt-1">Overprovision Infrastructure</div>
                </div>
              </div>
            </div>
          </section>

          {/* Benefits + Form Section */}
          <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left: Benefits */}
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-8">
                    Design Cost-Optimized Infrastructure<br />
                    <span className="text-emerald-600">Before You Deploy</span>
                  </h2>

                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                      <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">📊</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 text-lg">Pre-Deployment Cost Estimation</h3>
                        <p className="text-slate-600">See exactly what your infrastructure will cost before writing any code. No more surprise bills.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                      <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">🎯</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 text-lg">Right-Sized from Day One</h3>
                        <p className="text-slate-600">AI recommends optimal instance types based on your actual workload patterns, not guesswork.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                      <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">💡</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 text-lg">Learn from Past Decisions</h3>
                        <p className="text-slate-600">AI analyzes your existing infrastructure to recommend cost-efficient patterns that actually work for your org.</p>
                      </div>
                    </div>
                  </div>

                  {/* ROI Calculator Preview */}
                  <div className="mt-8 p-6 bg-slate-100 rounded-xl">
                    <h4 className="font-semibold text-slate-900 mb-4">Quick ROI Example</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Typical monthly cloud spend:</span>
                        <span className="font-semibold">$50,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Average waste (32%):</span>
                        <span className="font-semibold text-red-600">-$16,000</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-slate-300">
                        <span className="text-slate-600">Potential annual savings:</span>
                        <span className="font-bold text-emerald-600 text-lg">$192,000</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Signup Form */}
                <div>
                  <div className="bg-white rounded-2xl p-8 shadow-2xl border border-slate-200">
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold text-slate-900">Start Saving Today</h2>
                      <p className="text-slate-600 mt-2">Get early access to cost-optimized infrastructure design.</p>
                    </div>
                    
                    <SignupForm variant="light" source="page-b-cost" buttonText="Get Early Access →" />

                    <div className="mt-6 flex items-center justify-center space-x-4 text-sm text-slate-500">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 text-emerald-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Free to try
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 text-emerald-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        No credit card
                      </span>
                    </div>
                  </div>

                  {/* Trust Badge */}
                  <div className="mt-6 text-center">
                    <p className="text-sm text-slate-500">
                      Trusted by teams managing <span className="text-emerald-600 font-semibold">$10M+</span> in cloud spend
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
