'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'about',
    label: 'About Us',
    title: 'Welcome to CarHome',
    description:
      'CarHome is a simple auto service platform designed to streamline how clients request repairs, book maintenance, and track vehicle service history. Our app makes it easier for customers and staff to manage cars, tasks, and appointments in one place.',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    alt: 'Car dashboard and service team',
  },
  {
    id: 'services',
    label: 'Our Services',
    title: 'Services Built for Your Vehicle',
    description:
      'We support car repair requests, diagnostics tracking, scheduled maintenance, parts replacement, and customer notifications. The app helps organize tasks, assign workers, and show service progress clearly from start to finish.',
    image:
      'https://images.unsplash.com/photo-1519677100203-a0e6682767b70?auto=format&fit=crop&w=1200&q=80',
    alt: 'Mechanic working on a car engine',
  },
  {
    id: 'team',
    label: 'Our Team',
    title: 'Meet the Team Behind CarHome',
    description:
      'Our team includes experienced technicians, helpful support staff, and app developers working together to create a fast, intuitive tool for managing auto repair shops and client service workflows.',
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Automotive team collaborating',
  },
  {
    id: 'contact',
    label: 'Contact Us',
    title: 'Get in Touch',
    description:
      'Have questions or want to add a new feature? Contact our support team to learn more about how CarHome can help your garage run more smoothly and deliver outstanding customer service.',
    image:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Customer support team ready to help',
  },
];

export default function RootPage() {
  const [activeTab, setActiveTab] = useState('about');
  const selectedTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', color: '#1f2937' }}>
      <section style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>CarHome</h1>
          <p style={{ fontSize: '1rem', lineHeight: 1.8, color: '#4b5563' }}>
            Explore the main sections of the app using the navigation below. Each section shows a short overview plus an image that describes the part of the platform.
          </p>
        </div>

        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.9rem 1.25rem',
                  borderRadius: '999px',
                  border: isActive ? '2px solid #2563eb' : '1px solid #d1d5db',
                  background: isActive ? '#eff6ff' : '#ffffff',
                  color: isActive ? '#1d4ed8' : '#374151',
                  cursor: 'pointer',
                  transition: 'all 150ms ease',
                  boxShadow: isActive ? '0 10px 25px rgba(37, 99, 235, 0.12)' : 'none',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <article
          style={{
            display: 'grid',
            gap: '2rem',
            gridTemplateColumns: '1fr',
            background: '#ffffff',
            borderRadius: '1.25rem',
            padding: '1.75rem',
            boxShadow: '0 24px 80px rgba(15, 23, 42, 0.08)',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{selectedTab.title}</h2>
            <p style={{ fontSize: '1rem', lineHeight: 1.75, color: '#4b5563' }}>{selectedTab.description}</p>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <img
              src={selectedTab.image}
              alt={selectedTab.alt}
              style={{ width: '100%', borderRadius: '1rem', objectFit: 'cover', minHeight: '320px' }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {tabs.map((tab) => (
                <span
                  key={`${tab.id}-badge`}
                  style={{
                    padding: '0.5rem 0.85rem',
                    borderRadius: '999px',
                    background: tab.id === activeTab ? '#e0f2fe' : '#f3f4f6',
                    color: tab.id === activeTab ? '#0c4a6e' : '#4b5563',
                    fontSize: '0.9rem',
                  }}
                >
                  {tab.label}
                </span>
              ))}
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
