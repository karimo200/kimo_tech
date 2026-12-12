import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Rig Compatibility');
  const [message, setMessage] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setTicketId(`INQ-${Math.floor(1000 + Math.random() * 9000)}`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-6 py-12">
      <div className="border-b border-[#E2E8F0] pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
          Contact
        </h1>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
            <dl className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <dt className="font-semibold text-[#0F172A]">Lab</dt>
                  <dd className="mt-0.5 font-normal text-[#475569]">
                    440 Precision Way, Austin, TX 78701
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <dt className="font-semibold text-[#0F172A]">Email</dt>
                  <dd className="mt-0.5 font-normal text-[#475569]">support@kitpc.studio</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <dt className="font-semibold text-[#0F172A]">Phone</dt>
                  <dd className="mt-0.5 font-normal text-[#475569] tabular-nums">+1 (512) 555-0194</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <dt className="font-semibold text-[#0F172A]">Hours</dt>
                  <dd className="mt-0.5 font-normal text-[#475569] tabular-nums">Mon – Sat · 09:00–19:00</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Message
            </h2>

            {ticketId ? (
              <div className="mt-6 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] p-6">
                <div className="flex items-center gap-2 text-[#0F172A]">
                  <CheckCircle2 className="h-5 w-5 text-[#2563EB]" />
                  <span className="text-base font-semibold tabular-nums">
                    Sent #{ticketId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setTicketId(null)}
                  className="mt-4 cursor-pointer rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A]"
                >
                  New Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#475569]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Vance"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#475569]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@studio.com"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#475569]">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 h-11 w-full cursor-pointer rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-normal text-[#0F172A] focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                  >
                    <option value="Rig Compatibility">Rig Compatibility</option>
                    <option value="Order Status">Order Status</option>
                    <option value="Bulk Builds">Bulk Builds</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#475569]">
                    Details
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question..."
                    className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-sm font-normal text-[#0F172A] placeholder-[#94A3B8] focus-visible:border-[#2563EB] focus-visible:bg-white focus-visible:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
