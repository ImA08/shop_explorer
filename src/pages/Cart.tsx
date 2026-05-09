import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ChevronRight, Lock } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import Navbar from '../components/Navbar';
import { FooterCompact } from '../components/Footer';

function parseImageUrl(raw: string): string {
  try {
    const cleaned = raw.replace(/'/g, '"');
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) return parsed[0];
  } catch {}
  return raw.replace(/[\[\]"']/g, '');
}

export default function Cart() {
  const navigate = useNavigate();
  const { cart, isLoading, updateQty, removeItem, subtotal, totalItems, clearCart } = useCart();

  const SHIPPING = 15;
  const taxRate = 0.0825;
  const tax = subtotal * taxRate;
  const total = subtotal + SHIPPING + tax;

  const handleCheckout = () => {
    const orderData = {
      items: cart,
      subtotal,
      shipping: SHIPPING,
      tax,
      total,
      orderNumber: `#SE-${Math.floor(Math.random() * 900000000 + 100000000)}`,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    };
    clearCart();
    navigate('/order-confirmation', { state: orderData });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Your Cart</h1>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="rounded-xl border border-gray-200 p-5 animate-pulse flex gap-4">
                  <div className="w-24 h-24 bg-gray-200 rounded-lg shrink-0" />
                  <div className="flex-1 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                    <div className="h-8 bg-gray-200 rounded w-28 mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
              <p className="text-sm text-gray-500 mb-6">Add some products to get started.</p>
              <Link to="/" id="continue-shopping-empty" className="btn-primary text-sm px-6 py-2.5">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* ── Cart Items ─────────────────────────────────── */}
              <div className="flex-1 space-y-4">
                {cart.map((item) => {
                  const imageUrl = parseImageUrl(item.images?.[0] || '');
                  return (
                    <div
                      key={item.id}
                      className="flex items-start gap-4 rounded-xl border border-gray-200 p-5 bg-white"
                    >
                      {/* Image */}
                      <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-100">
                        <img
                          src={imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://placehold.co/96x96/f3f4f6/9ca3af?text=Img`;
                          }}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-base font-bold text-gray-900 truncate">{item.title}</h3>
                            <p className="text-sm text-gray-500 mt-0.5">{item.category.name}</p>
                          </div>
                          <span className="text-base font-bold text-blue-600 shrink-0">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>

                        {/* Qty + Remove */}
                        <div className="flex items-center justify-between mt-4">
                          {/* Quantity controls */}
                          <div className="flex items-center gap-0 border border-gray-300 rounded-lg overflow-hidden">
                            <button
                              id={`decrement-${item.id}`}
                              onClick={() => {
                                if (item.quantity <= 1) removeItem(item.id);
                                else updateQty({ id: item.id, quantity: item.quantity - 1 });
                              }}
                              className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 transition-colors text-lg leading-none font-medium"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="px-4 py-1.5 text-sm font-semibold text-gray-900 border-x border-gray-300 min-w-[2.5rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              id={`increment-${item.id}`}
                              onClick={() => updateQty({ id: item.id, quantity: item.quantity + 1 })}
                              className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 transition-colors text-lg leading-none font-medium"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          {/* Remove */}
                          <button
                            id={`remove-${item.id}`}
                            onClick={() => removeItem(item.id)}
                            className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ── Order Summary ─────────────────────────────── */}
              <div className="w-full lg:w-80 shrink-0">
                <div className="rounded-xl border border-gray-200 p-6 bg-white">
                  <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping estimate</span>
                      <span>${SHIPPING.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Tax estimate</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3 flex justify-between text-base font-bold text-gray-900">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    id="proceed-to-checkout-btn"
                    onClick={handleCheckout}
                    className="w-full mt-5 btn-primary py-3.5 text-sm font-semibold justify-center"
                  >
                    Proceed to Checkout
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-xs text-gray-400 mt-3">
                    <Lock className="w-3 h-3" />
                    Secure checkout powered by Stripe.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <FooterCompact />
    </div>
  );
}
