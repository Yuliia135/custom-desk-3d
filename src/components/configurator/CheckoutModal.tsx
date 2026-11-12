'use client';

import React, { useState } from 'react';
import { X, CreditCard, Lock, CheckCircle2, Loader2, Truck, ShieldCheck } from 'lucide-react';
import { DeskConfig } from '@/schemas/desk';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: DeskConfig;
  totalAmount: number;
  materialLabel: string;
  legStyleLabel: string;
  legMaterialLabel: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  config,
  totalAmount,
  materialLabel,
  legStyleLabel,
  legMaterialLabel,
}) => {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [fullName, setFullName] = useState('Alex Morgan');
  const [email, setEmail] = useState('alex.morgan@example.com');
  const [address, setAddress] = useState('742 Evergreen Terrace, Austin, TX');
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    const generatedOrder = `DS-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generatedOrder);

    setTimeout(() => {
      setStep('success');
    }, 1200);
  };

  const handleResetAndClose = () => {
    setStep('form');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg rounded-2xl border border-neutral-800 bg-neutral-900 text-neutral-100 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Lock className="h-3.5 w-3.5" />
            </div>
            <span className="text-sm font-bold tracking-tight text-white">
              {step === 'success' ? 'Order Confirmed' : 'Secure Checkout'}
            </span>
          </div>
          <button
            onClick={handleResetAndClose}
            className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-800 hover:text-white transition"
            aria-label="Close checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step 1: Order Form */}
        {step === 'form' && (
          <form onSubmit={handlePay} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
            {/* Configuration Summary Card */}
            <div className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                <span className="font-semibold text-white">Custom Studio Desk</span>
                <span className="font-mono text-base font-bold text-emerald-400">
                  ${totalAmount.toFixed(2)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-y-1.5 text-neutral-400 pt-1">
                <span>Dimensions:</span>
                <span className="text-right font-mono text-neutral-200">
                  {config.width} × {config.depth} × {config.height} cm
                </span>
                <span>Tabletop:</span>
                <span className="text-right text-neutral-200">{materialLabel}</span>
                <span>Frame:</span>
                <span className="text-right text-neutral-200">
                  {legStyleLabel} ({legMaterialLabel})
                </span>
                {(config.cableManagement || config.wirelessCharger || config.ledColor !== 'OFF') && (
                  <>
                    <span>Accessories:</span>
                    <span className="text-right text-neutral-200">
                      {[
                        config.cableManagement && 'Cable Tray',
                        config.wirelessCharger && '15W Qi Charger',
                        config.ledColor !== 'OFF' && 'RGB Backlight',
                      ]
                        .filter(Boolean)
                        .join(', ')}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Shipping Details */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Shipping Information
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-neutral-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-neutral-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] text-neutral-400 mb-1">Delivery Address</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Payment Details
              </div>
              <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-neutral-200 font-medium">
                    <CreditCard className="h-4 w-4 text-emerald-400" />
                    <span>Card</span>
                  </div>
                  <span className="font-mono text-[11px] text-neutral-500">VISA •••• 4242</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    defaultValue="4242 •••• •••• 4242"
                    className="col-span-2 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 font-mono text-xs text-neutral-200 focus:border-emerald-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    defaultValue="12/28"
                    className="rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 font-mono text-xs text-neutral-200 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-emerald-400" /> Free White-Glove Delivery
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> 5-Year Warranty
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-neutral-950 font-bold text-sm transition shadow-lg shadow-emerald-500/20"
            >
              Pay ${totalAmount.toFixed(2)}
            </button>
          </form>
        )}

        {/* Step 2: Processing */}
        {step === 'processing' && (
          <div className="p-12 flex flex-col items-center justify-center text-center space-y-4">
            <Loader2 className="h-10 w-10 text-emerald-400 animate-spin" />
            <div>
              <div className="text-base font-semibold text-white">Processing Payment...</div>
              <div className="text-xs text-neutral-400 mt-1">
                Securing your custom build specification
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Order Confirmed */}
        {step === 'success' && (
          <div className="p-8 flex flex-col items-center text-center space-y-5">
            <div className="h-14 w-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white">Thank you, {fullName}!</h3>
              <p className="text-xs text-neutral-400">
                Your custom desk order has been received and queued for crafting.
              </p>
            </div>

            <div className="w-full rounded-xl border border-neutral-800 bg-neutral-950 p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-400">Order Number:</span>
                <span className="font-mono font-bold text-emerald-400">#{orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Confirmation Sent To:</span>
                <span className="text-neutral-200">{email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Estimated Delivery:</span>
                <span className="text-neutral-200">5–7 Business Days</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-neutral-800">
                <span className="font-semibold text-white">Amount Paid:</span>
                <span className="font-mono font-bold text-white">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="w-full py-3 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-sm transition"
            >
              Back to DeskStudio
            </button>
          </div>
        )}
      </div>
    </div>
  );
};