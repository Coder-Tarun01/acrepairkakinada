import Link from 'next/link';
import { ArrowRight, Snowflake } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-[#0B192C] text-[#38BDF8] flex items-center justify-center mx-auto shadow-md">
          <Snowflake className="w-7 h-7" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
          Page Not Found
        </h1>
        <p className="text-base text-[#475569]">
          The page you are looking for may have moved. Browse our AC &amp; HVAC services in
          Kakinada or return to the homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold transition-colors"
          >
            <span>Back to Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white hover:border-[#0284C7] text-sm font-semibold text-[#0F172A] transition-colors"
          >
            <span>View All Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
