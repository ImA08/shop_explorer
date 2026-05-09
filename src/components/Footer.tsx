import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Shop Explorer</h2>
            <p className="text-sm text-gray-500 max-w-xs">
              Curating the finest selection of modern electronics and lifestyle goods for the discerning individual.
            </p>
            <p className="text-xs text-gray-400 mt-4">© 2024 Shop Explorer. All rights reserved.</p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              {['About Us', 'Contact', 'Careers'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2">
              {['Shipping', 'Privacy Policy', 'Terms of Service'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Compact footer used on Cart / Confirmation pages
export function FooterCompact() {
  return (
    <footer className="bg-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <Link to="/" className="text-lg font-bold text-gray-900">Shop Explorer</Link>
          <p className="text-xs text-gray-400 mt-1">© 2024 Shop Explorer. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap gap-6">
          {['About Us', 'Contact', 'Shipping', 'Privacy Policy', 'Terms of Service'].map((link) => (
            <a key={link} href="#" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">{link}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
