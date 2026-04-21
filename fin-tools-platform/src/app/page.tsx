import Link from 'next/link';

export default function LandingPage() {
  const tools = [
    {
      title: 'Invoice Extractor',
      description: 'Automatically parse and extract key data from bulk invoices using AI.',
      icon: '📄',
    },
    {
      title: 'Bank Statement Extractor',
      description: 'Convert PDF bank statements into clean, structured CSV or Excel formats.',
      icon: '🏦',
    },
    {
      title: 'Audit Checklist',
      description: 'Streamline your audit processes with dynamic, trackable checklists.',
      icon: '✅',
    },
    {
      title: 'Reconciliation Engine',
      description: 'Match transactions across ledgers and bank statements instantly.',
      icon: '⚖️',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] font-sans selection:bg-[#0F172A] selection:text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#0F172A] rounded flex items-center justify-center text-white font-bold">
            F
          </div>
          <span className="font-semibold text-xl tracking-tight">FinTools</span>
        </div>
        <div>
          <Link
            href="/login"
            className="px-5 py-2.5 bg-[#0F172A] text-white text-sm font-medium rounded-md hover:bg-[#334155] transition-colors"
          >
            Log In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 py-20 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#111827] max-w-3xl leading-tight">
          The elegant super app for <br className="hidden md:block" /> modern finance teams.
        </h1>
        <p className="mt-6 text-lg text-[#6B7280] max-w-2xl">
          A unified, high-performance suite of financial tools built for our internal teams and clients. Extract, reconcile, and audit with confidence.
        </p>
        <div className="mt-10">
          <Link
            href="/login"
            className="px-6 py-3 bg-[#0F172A] text-white text-base font-medium rounded-md hover:bg-[#334155] transition-colors shadow-sm"
          >
            Access Platform
          </Link>
        </div>

        {/* Tools Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full text-left">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-md border border-[#E5E7EB] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.05),0_4px_6px_-2px_rgba(0,0,0,0.025)] transition-shadow duration-200"
            >
              <div className="text-3xl mb-4">{tool.icon}</div>
              <h3 className="text-lg font-medium text-[#111827] mb-2">{tool.title}</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {tool.description}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
