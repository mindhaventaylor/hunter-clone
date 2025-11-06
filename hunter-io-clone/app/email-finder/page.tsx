'use client';
import { useState } from 'react';

export default function EmailFinder() {
  const [mode, setMode] = useState('name');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [verification, setVerification] = useState<any>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    domain: '',
    company: '',
    email: ''
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResults([]);
    setVerification(null);

    try {
      if (mode === 'verify') {
        const res = await fetch('/api/emails/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email })
        });
        const data = await res.json();
        setVerification(data.data);
      } else {
        const params = new URLSearchParams();
        if (formData.company) params.append('company', formData.company);
        const res = await fetch(`/api/emails/search?${params}`);
        const data = await res.json();
        setResults(data.data || []);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Email Finder</h1>
          <p className="text-xl text-gray-600">Find professional email addresses in seconds</p>
        </div>

        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex justify-center mb-8">
            <img 
              src="/images/email_security_9.jpg" 
              alt="Email security and verification illustration"
              className="rounded-lg shadow-lg max-w-full h-auto max-h-48 object-cover"
            />
          </div>
        </div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-lg border p-1">
            <button onClick={() => setMode('name')} className={`px-6 py-2 rounded-md ${mode === 'name' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}>
              Find by Name
            </button>
            <button onClick={() => setMode('company')} className={`px-6 py-2 rounded-md ${mode === 'company' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}>
              Find by Company
            </button>
            <button onClick={() => setMode('verify')} className={`px-6 py-2 rounded-md ${mode === 'verify' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}>
              Verify Email
            </button>
          </div>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-white p-6 rounded-lg border">
            <form onSubmit={handleSearch} className="space-y-4">
              {mode === 'name' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={e => setFormData({...formData, firstName: e.target.value})}
                      className="px-4 py-2 border rounded-lg"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={e => setFormData({...formData, lastName: e.target.value})}
                      className="px-4 py-2 border rounded-lg"
                      required
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="company.com"
                    value={formData.domain}
                    onChange={e => setFormData({...formData, domain: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg"
                    required
                  />
                </>
              )}
              
              {mode === 'company' && (
                <input
                  type="text"
                  placeholder="Company name"
                  value={formData.company}
                  onChange={e => setFormData({...formData, company: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
              )}
              
              {mode === 'verify' && (
                <input
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
              )}
              
              <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                {loading ? 'Searching...' : mode === 'verify' ? 'Verify Email' : 'Find Email'}
              </button>
            </form>
          </div>
        </div>

        {verification && (
          <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg border">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold">Verification Result</h3>
                <p className="text-gray-600">{verification.email}</p>
              </div>
              <div>
                <span className={`px-4 py-2 rounded-full font-medium ${verification.valid ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {verification.status}
                </span>
                <p className="text-sm text-gray-600 mt-2">Confidence: {verification.confidence}%</p>
              </div>
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Found {results.length} results</h2>
            <div className="space-y-4">
              {results.map(result => (
                <div key={result.id} className="bg-white p-6 rounded-lg border hover:shadow-lg transition-shadow">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-lg font-bold">{result.firstName} {result.lastName}</h3>
                      <p className="text-gray-600">{result.position}</p>
                      <p className="text-blue-600 font-medium">{result.email}</p>
                      <p className="text-sm text-gray-500">{result.company} • {result.sources} sources</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm ${result.verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {result.verified ? 'Verified' : 'Not verified'}
                      </span>
                      <p className="text-sm text-gray-600 mt-2">{result.confidence}% confidence</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
