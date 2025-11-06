export default function APIDocs() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Hunter API Documentation</h1>
          <p className="text-xl text-gray-600">Integrate Hunter&apos;s powerful email verification tools into your applications</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* API Overview */}
          <div className="bg-white rounded-lg border p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">API Overview</h2>
            <p className="text-gray-600 mb-6">
              Our RESTful API allows you to programmatically search for and verify email addresses. 
              With simple HTTP requests, you can access our database of over 300 million professional email addresses.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Base URL</h3>
              <code className="text-sm text-blue-600">https://api.hunter.io/v2/</code>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Authentication</h3>
              <p className="text-sm text-gray-600">
                Include your API key in the request header: <code className="bg-gray-200 px-2 py-1 rounded">Authorization: Bearer YOUR_API_KEY</code>
              </p>
            </div>
          </div>

          {/* Key Features */}
          <div className="bg-white rounded-lg border p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <h3 className="font-semibold text-gray-900">Email Search</h3>
                  <p className="text-gray-600">Find professional email addresses using person&apos;s name and company domain</p>
                </div>
              </li>
              
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <h3 className="font-semibold text-gray-900">Email Verification</h3>
                  <p className="text-gray-600">Verify email deliverability and syntax with detailed confidence scores</p>
                </div>
              </li>
              
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <h3 className="font-semibold text-gray-900">Domain Search</h3>
                  <p className="text-gray-600">Find all professional email addresses from a specific domain</p>
                </div>
              </li>
              
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <h3 className="font-semibold text-gray-900">High Accuracy</h3>
                  <p className="text-gray-600">98% accuracy rate with real-time verification</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* API Endpoints */}
        <div className="mt-12 bg-white rounded-lg border p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">API Endpoints</h2>
          
          <div className="space-y-8">
            {/* Search Endpoint */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Search for Emails</h3>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <code className="text-sm text-gray-800">
                  GET /api/v2/email-finder?first_name=John&last_name=Doe&domain=company.com&api_key=YOUR_API_KEY
                </code>
              </div>
              <p className="text-gray-600">
                Find professional email addresses using a person&apos;s name and company domain. 
                Returns matching emails with verification status and confidence scores.
              </p>
            </div>

            {/* Verify Endpoint */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Verify Email</h3>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <code className="text-sm text-gray-800">
                  GET /api/v2/email-verifier?email=john@company.com&api_key=YOUR_API_KEY
                </code>
              </div>
              <p className="text-gray-600">
                Verify if an email address is deliverable. Checks syntax, domain validity, 
                mailbox existence, and provides a confidence score.
              </p>
            </div>

            {/* Domain Search Endpoint */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Domain Search</h3>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <code className="text-sm text-gray-800">
                  GET /api/v2/domain-search?domain=company.com&api_key=YOUR_API_KEY
                </code>
              </div>
              <p className="text-gray-600">
                Find all professional email addresses from a specific domain. 
                Returns a list of employees with their roles and contact information.
              </p>
            </div>
          </div>
        </div>

        {/* Response Format */}
        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg border p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Request Parameters</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900">first_name (optional)</h3>
                <p className="text-gray-600">Person&apos;s first name</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">last_name (optional)</h3>
                <p className="text-gray-600">Person&apos;s last name</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">domain (required)</h3>
                <p className="text-gray-600">Company&apos;s domain name</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">email (required for verification)</h3>
                <p className="text-gray-600">Email address to verify</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">api_key (required)</h3>
                <p className="text-gray-600">Your API authentication key</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Response Fields</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900">email</h3>
                <p className="text-gray-600">The found or verified email address</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">status</h3>
                <p className="text-gray-600">Verification status (valid/invalid/risky)</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">confidence</h3>
                <p className="text-gray-600">Confidence score (0-100%)</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">sources</h3>
                <p className="text-gray-600">Number of data sources found</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">first_name, last_name</h3>
                <p className="text-gray-600">Person&apos;s name information</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-blue-600 rounded-lg text-white text-center p-8">
          <h2 className="text-2xl font-bold mb-4">Ready to integrate?</h2>
          <p className="text-xl mb-6">Start building with our powerful API today</p>
          <div className="flex gap-4 justify-center">
            <a href="/pricing" className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 font-medium">
              View Pricing
            </a>
            <a href="/signup" className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium">
              Get API Key
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}