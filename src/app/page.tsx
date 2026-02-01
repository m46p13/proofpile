import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-600">✦ ProofPile</div>
          <div className="space-x-4">
            <Link href="/login" className="text-gray-600 hover:text-gray-900">
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              Get Started Free
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Collect testimonials.
            <br />
            <span className="text-indigo-600">Display social proof.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Create a simple form, share with customers, embed beautiful
            testimonials on your site. No coding required.
          </p>
          <div className="space-x-4">
            <Link
              href="/signup"
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 inline-block"
            >
              Start Collecting — Free
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Free up to 5 testimonials. No credit card required.
          </p>
        </div>

        {/* How it works */}
        <div className="max-w-4xl mx-auto mt-24">
          <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-2xl mb-4">
                1
              </div>
              <h3 className="font-semibold text-lg mb-2">Create a form</h3>
              <p className="text-gray-600">
                Set up your testimonial collection form in seconds.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-2xl mb-4">
                2
              </div>
              <h3 className="font-semibold text-lg mb-2">Share the link</h3>
              <p className="text-gray-600">
                Send to customers via email, social, or embed on your site.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-2xl mb-4">
                3
              </div>
              <h3 className="font-semibold text-lg mb-2">Embed & display</h3>
              <p className="text-gray-600">
                Copy the widget code and showcase testimonials anywhere.
              </p>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="max-w-4xl mx-auto mt-24">
          <h2 className="text-3xl font-bold text-center mb-12">
            Simple pricing
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-sm border-2 border-gray-100">
              <h3 className="font-semibold text-xl mb-2">Free</h3>
              <p className="text-4xl font-bold mb-4">
                $0<span className="text-lg text-gray-500">/mo</span>
              </p>
              <ul className="space-y-2 text-gray-600 mb-6">
                <li>✓ 1 collection form</li>
                <li>✓ Up to 5 testimonials</li>
                <li>✓ Basic embed widget</li>
                <li>✓ ProofPile branding</li>
              </ul>
              <Link
                href="/signup"
                className="block text-center bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200"
              >
                Get Started
              </Link>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border-2 border-indigo-600">
              <h3 className="font-semibold text-xl mb-2">Pro</h3>
              <p className="text-4xl font-bold mb-4">
                $9<span className="text-lg text-gray-500">/mo</span>
              </p>
              <ul className="space-y-2 text-gray-600 mb-6">
                <li>✓ Unlimited forms</li>
                <li>✓ Unlimited testimonials</li>
                <li>✓ Custom styling</li>
                <li>✓ No branding</li>
                <li>✓ Priority support</li>
              </ul>
              <Link
                href="/signup?plan=pro"
                className="block text-center bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 mt-20 border-t">
        <div className="text-center text-gray-500">
          <p>© 2026 ProofPile. Built by Magpie 🪶</p>
        </div>
      </footer>
    </div>
  );
}
