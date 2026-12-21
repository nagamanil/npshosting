/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import type { HostingPlan, PageId } from './data/siteData';
import type { BillingCycle } from './utils/pricing';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { InnerPage } from './components/InnerPage';
import { OrderModal } from './components/OrderModal';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [selectedRegion, setSelectedRegion] = useState<string>('us');
  const [modalMode, setModalMode] = useState<'order' | 'portal' | null>(null);
  const [activePlan, setActivePlan] = useState<HostingPlan | null>(null);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOrderPlan = useCallback((plan: HostingPlan) => {
    setActivePlan(plan);
    setModalMode('order');
  }, []);

  const handleOpenPortal = useCallback(() => {
    setModalMode('portal');
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalMode(null);
  }, []);

  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: 'NexusVPS — High-Performance Trading & Forex VPS Hosting',
      'vps-hosting': 'High-Performance VPS Hosting | NexusVPS',
      'forex-vps': 'Forex VPS Hosting for MT4 & MT5 | NexusVPS',
      'trading-vps': 'Trading VPS for Algorithmic Trading | NexusVPS',
      'windows-vps': 'Windows VPS Hosting with RDP Access | NexusVPS',
      locations: 'Global VPS Server Locations | NexusVPS',
      pricing: 'VPS Hosting Plans & EUR Pricing | NexusVPS',
      about: 'About NexusVPS | Trading Infrastructure Provider',
      faq: 'Trading VPS Hosting FAQ | NexusVPS',
      contact: 'Contact Sales & Technical Support | NexusVPS',
      terms: 'Terms & Conditions | NexusVPS',
      privacy: 'Privacy Policy | NexusVPS',
      refund: 'Refund Policy | NexusVPS',
    };
    document.title = titles[activePage];
  }, [activePage]);

  return (
    <div className="flex min-h-screen flex-col bg-[#080D19] text-[#A9B5C7]">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenPortal={handleOpenPortal}
      />

      <main className="flex-1">
        {activePage === 'home' ? (
          <HomePage
            billingCycle={billingCycle}
            onBillingCycleChange={setBillingCycle}
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
            onNavigate={handleNavigate}
            onOrderPlan={handleOrderPlan}
          />
        ) : (
          <InnerPage
            page={activePage}
            billingCycle={billingCycle}
            onBillingCycleChange={setBillingCycle}
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
            onNavigate={handleNavigate}
            onOrderPlan={handleOrderPlan}
            onOpenPortal={handleOpenPortal}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectRegion={setSelectedRegion}
        onOpenPortal={handleOpenPortal}
      />

      <OrderModal
        mode={modalMode}
        plan={activePlan}
        billingCycle={billingCycle}
        onBillingCycleChange={setBillingCycle}
        selectedRegion={selectedRegion}
        onSelectRegion={setSelectedRegion}
        onClose={handleCloseModal}
      />
    </div>
  );
}
