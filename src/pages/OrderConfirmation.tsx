import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Headphones } from 'lucide-react';
import { FooterCompact } from '../components/Footer';

interface OrderItem {
  id: number;
  title: string;
  quantity: number;
  price: number;
}

interface OrderState {
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  orderNumber: string;
  date: string;
}

export default function OrderConfirmation() {
  const location = useLocation();
  const order = location.state as OrderState | null;

  // Fallback data if navigated directly (no state)
  const orderData: OrderState = order || {
    items: [{ id: 1, title: 'Premium Wireless Headphones', quantity: 1, price: 349.99 }],
    subtotal: 349.99,
    shipping: 15,
    tax: 28.87,
    total: 393.86,
    orderNumber: '#SE-987654321',
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 w-full max-w-lg p-8 sm:p-10">
          {/* Success icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-blue-600" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-2">Thank You!</h1>
          <p className="text-sm text-gray-500 text-center mb-8 leading-relaxed">
            Your order has been placed successfully. We've sent a confirmation email with all the details.
          </p>

          {/* Order Summary box */}
          <div className="bg-gray-50 rounded-xl p-5 mb-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Order Number:</span>
                <span className="font-bold text-gray-900">{orderData.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date:</span>
                <span className="text-gray-700">{orderData.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Total Amount:</span>
                <span className="font-bold text-blue-600">${orderData.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Items list */}
            <div className="mt-4 border-t border-gray-200 pt-4 space-y-2">
              {orderData.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md bg-gray-200 flex items-center justify-center shrink-0">
                      <Headphones className="w-3.5 h-3.5 text-gray-500" />
                    </div>
                    <span className="text-gray-700 truncate max-w-[200px]">{item.title}</span>
                  </div>
                  <span className="text-gray-500 shrink-0">x{item.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/"
              id="continue-shopping-btn"
              className="flex-1 btn-primary py-3 text-sm font-semibold justify-center"
            >
              Continue Shopping
            </Link>
            <button
              id="view-order-status-btn"
              className="flex-1 btn-secondary py-3 text-sm font-semibold"
            >
              View Order Status
            </button>
          </div>
        </div>
      </main>

      <FooterCompact />
    </div>
  );
}
