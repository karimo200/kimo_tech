import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  PackageCheck,
  Truck,
} from 'lucide-react';
import { CartItem, OrderRecord, PageRoute } from '../types';
import { ProductVisual } from '../components/ProductVisual';

interface CheckoutPageProps {
  items: CartItem[];
  fastBuyNote: string | null;
  onOrderConfirmed: (order: OrderRecord) => void;
  onNavigate: (page: PageRoute) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  fastBuyNote,
  onOrderConfirmed,
  onNavigate,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const baseShipping = subtotal === 0 || subtotal >= 250 ? 0 : 18;
  const shipping = deliveryMethod === 'express' ? 29 : baseShipping;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      setErrorMsg('Complete all shipping fields.');
      return;
    }
    if (paymentMethod === 'card' && (cardNumber.replace(/\s/g, '').length < 12 || !cardExpiry.trim() || !cardCvc.trim())) {
      setErrorMsg('Enter valid card details or select Cash on Delivery.');
      return;
    }

    setErrorMsg(null);
    const order: OrderRecord = {
      orderNumber: `KP-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString(),
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      deliveryMethod,
      paymentMethod,
      items: [...items],
      subtotal,
      shipping,
      tax,
      total,
    };

    setConfirmedOrder(order);
    onOrderConfirmed(order);
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-[1280px] px-6 py-14">
        <div className="mx-auto max-w-2xl rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-sm">
          <div className="flex items-center gap-2.5 text-[#2563EB]">
            <CheckCircle2 className="h-6 w-6" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Confirmed
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-bold text-[#0F172A] tabular-nums">
            Order #{confirmedOrder.orderNumber}
          </h1>
          <p className="mt-1.5 text-sm font-normal text-[#475569]">
            Receipt sent to {confirmedOrder.customerEmail}.
          </p>

          <div className="mt-6 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <div>
                <div className="font-normal text-[#64748B]">Ship To</div>
                <div className="mt-1 font-medium text-[#0F172A]">{confirmedOrder.address}</div>
                <div className="font-normal text-[#475569] tabular-nums">
                  {confirmedOrder.city}, {confirmedOrder.postalCode}
                </div>
              </div>
              <div>
                <div className="font-normal text-[#64748B]">Payment</div>
                <div className="mt-1 font-medium text-[#0F172A]">
                  {confirmedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}
                </div>
                <div className="font-normal text-[#475569]">
                  {confirmedOrder.deliveryMethod === 'express' ? 'Express (24h)' : 'Standard'}
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-[#E2E8F0] pt-4">
              <ul className="space-y-2 text-sm">
                {confirmedOrder.items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex items-center justify-between">
                    <span className="font-normal text-[#475569] tabular-nums">
                      {quantity}x {product.name}
                    </span>
                    <span className="font-medium text-[#0F172A] tabular-nums">
                      ${(product.price * quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3">
                <span className="font-semibold text-[#0F172A]">Total</span>
                <span className="text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums">
                  ${confirmedOrder.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="cursor-pointer rounded-lg border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#CBD5E1]"
            >
              Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="mx-auto max-w-lg rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center">
          <PackageCheck className="mx-auto h-10 w-10 text-[#2563EB]" />
          <h1 className="mt-4 text-2xl font-bold text-[#0F172A]">
            No items in checkout
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="mt-6 cursor-pointer rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B]"
          >
            Shop Parts
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-6 py-10">
      <div className="border-b border-[#E2E8F0] pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
          Checkout
        </h1>

        {fastBuyNote && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1.5 text-xs font-medium text-[#0F172A]">
            <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
            <span>{fastBuyNote}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {errorMsg && (
            <div
              role="alert"
              className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#991B1B]"
            >
              {errorMsg}
            </div>
          )}

          {/* Shipping */}
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-6">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Shipping
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold text-[#475569]">
                  Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-xs font-semibold text-[#475569]">
                  Email
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="alex@studio.io"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#475569]">
                  Phone
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+1 (512) 555-0148"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] tabular-nums focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                />
              </div>

              <div>
                <label htmlFor="chk-postal" className="block text-xs font-semibold text-[#475569]">
                  Postal Code
                </label>
                <input
                  id="chk-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="78701"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] tabular-nums focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-addr" className="block text-xs font-semibold text-[#475569]">
                  Street Address
                </label>
                <input
                  id="chk-addr"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="742 Evergreen Terrace, Unit 4B"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-city" className="block text-xs font-semibold text-[#475569]">
                  City
                </label>
                <input
                  id="chk-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Austin, TX"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Delivery */}
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-6">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Delivery
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod('standard')}
                className={`cursor-pointer rounded-lg border p-4 text-left transition-colors ${
                  deliveryMethod === 'standard'
                    ? 'border-[#2563EB] bg-[#EFF6FF]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#0F172A]">Standard (3–5d)</span>
                  <span className="text-xs font-medium text-[#2563EB] tabular-nums">
                    {baseShipping === 0 ? 'Free' : `$${baseShipping}`}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod('express')}
                className={`cursor-pointer rounded-lg border p-4 text-left transition-colors ${
                  deliveryMethod === 'express'
                    ? 'border-[#2563EB] bg-[#EFF6FF]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#0F172A]">Express (24h)</span>
                  <span className="text-xs font-medium text-[#0F172A] tabular-nums">$29</span>
                </div>
              </button>
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-6">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Payment
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-left transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-[#2563EB] bg-[#EFF6FF]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                }`}
              >
                <CreditCard className="h-5 w-5 text-[#2563EB]" />
                <span className="text-sm font-semibold text-[#0F172A]">Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-left transition-colors ${
                  paymentMethod === 'cod'
                    ? 'border-[#2563EB] bg-[#EFF6FF]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                }`}
              >
                <Truck className="h-5 w-5 text-[#2563EB]" />
                <span className="text-sm font-semibold text-[#0F172A]">Cash on Delivery</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="chk-card" className="block text-xs font-semibold text-[#475569]">
                    Card Number
                  </label>
                  <input
                    id="chk-card"
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4532 8910 2204 1189"
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] tabular-nums focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-exp" className="block text-xs font-semibold text-[#475569]">
                    Expiry
                  </label>
                  <input
                    id="chk-exp"
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="09/28"
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] tabular-nums focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-cvc" className="block text-xs font-semibold text-[#475569]">
                    CVC
                  </label>
                  <input
                    id="chk-cvc"
                    type="text"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    placeholder="482"
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] tabular-nums focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
            <h2 className="text-lg font-bold text-[#0F172A] tabular-nums">
              Order ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>

            <ul className="mt-4 max-h-[300px] divide-y divide-[#E2E8F0] overflow-y-auto pr-1">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-12 w-14 shrink-0 overflow-hidden rounded border border-[#E2E8F0] bg-white p-1">
                      <ProductVisual product={product} />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#0F172A]">
                        {product.name}
                      </div>
                      <div className="text-xs font-normal text-[#64748B] tabular-nums">
                        {quantity} × ${product.price.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-medium tracking-tight text-[#0F172A] tabular-nums">
                    ${(product.price * quantity).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2.5 border-t border-[#E2E8F0] pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="font-normal text-[#475569]">Subtotal</dt>
                <dd className="font-medium text-[#0F172A] tabular-nums">${subtotal.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-normal text-[#475569]">Shipping</dt>
                <dd className="font-medium text-[#0F172A] tabular-nums">
                  {shipping === 0 ? 'Free' : `$${shipping}`}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-normal text-[#475569]">Tax (8%)</dt>
                <dd className="font-medium text-[#0F172A] tabular-nums">${tax.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between border-t border-[#E2E8F0] pt-3 text-base">
                <dt className="font-semibold text-[#0F172A]">Total</dt>
                <dd className="text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums">
                  ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              className="mt-6 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
            >
              <Lock className="h-4 w-4" />
              <span>Place Order</span>
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
};
