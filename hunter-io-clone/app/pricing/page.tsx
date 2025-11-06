'use client';
import { useState, useEffect } from 'react';

export default function Pricing() {
  const [plans, setPlans] = useState<any[]>([]);
  const [billing, setBilling] = useState('yearly');

  useEffect(() => {
    fetch('/api/pricing')
      .then(res => res.json())
      .then(data => setPlans(data.data || []));
  }, []);

  return (
    <div className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h1>
          <p className="text-xl text-gray-600 mb-8">Choose the plan that fits your needs</p>
          
          <div className="inline-flex bg-white rounded-lg border p-1">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-6 py-2 rounded-md ${billing === 'monthly' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-6 py-2 rounded-md ${billing === 'yearly' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
            >
              Yearly <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {plans.map(plan => (
            <div key={plan.id} className={`bg-white rounded-lg border p-6 ${plan.popular ? 'ring-2 ring-blue-600' : ''}`}>
              {plan.popular && (
                <div className="text-center mb-4">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm">Most Popular</span>
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                {plan.price !== null ? (
                  <>
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className="text-gray-600">/month</span>
                  </>
                ) : (
                  <span className="text-4xl font-bold">Custom</span>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature: string, i: number) => (
                  <li key={i} className="flex items-start text-sm">
                    <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-lg font-medium ${plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50'}`}>
                {plan.id === 'free' ? 'Get started' : plan.id === 'enterprise' ? 'Contact sales' : 'Start free trial'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
