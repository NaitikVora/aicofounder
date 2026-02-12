# Blueprintr Landing Pages A/B Test Suite

A unified Next.js project containing 5 landing page variants for A/B testing different value propositions.

## 🚀 Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/blueprintr-landing-pages)

Or manually:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📊 Landing Page Variants

| Page | URL Path | Headline | Target Audience |
|------|----------|----------|-----------------|
| **A** | `/speed` | "Design Infrastructure in Hours, Not Weeks" | Platform Engineers |
| **B** | `/cost` | "Stop Wasting 32% of Your Cloud Budget" | FinOps / Eng Managers |
| **C** | `/collaboration` | "Figma for Infrastructure Design" | Engineering Teams |
| **D** | `/ai` | "AI That Knows Your Infrastructure Patterns" | Technical Architects |
| **E** | `/onboarding` | "Onboard Engineers in Days, Not Weeks" | Engineering Managers |

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 📈 A/B Testing Setup

### 1. Traffic Splitting

**Option A: URL-based (Simple)**
- Share different URLs with different audiences
- Track via UTM parameters: `?utm_source=linkedin&utm_campaign=speed`

**Option B: Vercel Split Testing (Recommended)**
```json
// vercel.json
{
  "redirects": [
    {
      "source": "/",
      "destination": "/speed",
      "permanent": false,
      "has": [{ "type": "cookie", "key": "ab-test", "value": "a" }]
    },
    {
      "source": "/",
      "destination": "/cost", 
      "permanent": false,
      "has": [{ "type": "cookie", "key": "ab-test", "value": "b" }]
    }
  ]
}
```

### 2. Analytics Integration

Add your analytics to `pages/_app.js`:

```javascript
// Example: Google Analytics
import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function App({ Component, pageProps }) {
  const router = useRouter()
  
  useEffect(() => {
    const handleRouteChange = (url) => {
      window.gtag('config', 'GA_MEASUREMENT_ID', { page_path: url })
    }
    router.events.on('routeChangeComplete', handleRouteChange)
    return () => router.events.off('routeChangeComplete', handleRouteChange)
  }, [router.events])

  return <Component {...pageProps} />
}
```

### 3. Form Submission Backend

Replace the console.log in `components/SignupForm.js` with your backend:

```javascript
// Example: Send to your API
const handleSubmit = async (e) => {
  e.preventDefault()
  
  await fetch('/api/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...formData,
      source: source,  // Which landing page
      timestamp: new Date().toISOString()
    })
  })
  
  setSubmitted(true)
}
```

### 4. Recommended Integrations

- **Email Collection**: Mailchimp, ConvertKit, Buttondown
- **Analytics**: Vercel Analytics, Mixpanel, Amplitude
- **Heatmaps**: Hotjar, FullStory
- **A/B Testing**: Vercel Edge Config, LaunchDarkly

## 📁 Project Structure

```
blueprintr-landing-pages/
├── components/
│   └── SignupForm.js      # Shared signup form component
├── pages/
│   ├── _app.js            # App wrapper (add analytics here)
│   ├── index.js           # Dashboard showing all variants
│   ├── speed.js           # Page A: Speed/Time Savings
│   ├── cost.js            # Page B: Cost Savings
│   ├── collaboration.js   # Page C: Collaboration
│   ├── ai.js              # Page D: AI/Intelligence
│   └── onboarding.js      # Page E: Onboarding/Knowledge
├── styles/
│   └── globals.css        # Global styles + Tailwind
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎯 Success Metrics

Track these for each variant:

1. **Conversion Rate** = Signups / Visitors
2. **Time on Page** = Engagement signal
3. **Scroll Depth** = Content interest
4. **Bounce Rate** = First impression quality

Run test for **2-4 weeks** minimum for statistical significance.

## 📝 License

MIT - Use freely for your startup!
