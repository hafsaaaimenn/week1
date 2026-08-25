import React from 'react';
import { Header, Footer, Card, Button, Form } from './index';

export function App() {
  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Components', href: '#components' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleFormSubmit = (data) => {
    console.log('Form data submitted:', data);
  };

  return (
    <div className="app-root">
      {/* 1. Header Component */}
      <Header
        title="Hafsa Aimen — React Practice"
        links={navLinks}
        actions={
          <Button variant="outline" size="sm" onClick={() => alert('React Component Demo')}>
            React Demo
          </Button>
        }
      />

      <main className="app-main container">
        <section className="demo-hero">
          <h1>Assignment 2: 5 Reusable React Components</h1>
          <p>This page demonstrates all 5 required reusable components: <strong>Header</strong>, <strong>Footer</strong>, <strong>Card</strong>, <strong>Button</strong>, and <strong>Form</strong>.</p>
        </section>

        {/* 2. Button Component Demos */}
        <section className="demo-section">
          <h2>1. Reusable Button Component</h2>
          <div className="btn-showcase">
            <Button variant="primary" size="md" onClick={() => alert('Primary Clicked')}>Primary Button</Button>
            <Button variant="secondary" size="md" onClick={() => alert('Secondary Clicked')}>Secondary Button</Button>
            <Button variant="outline" size="md" onClick={() => alert('Outline Clicked')}>Outline Button</Button>
            <Button variant="danger" size="md" onClick={() => alert('Danger Clicked')}>Danger Button</Button>
          </div>
        </section>

        {/* 3. Card Component Demos */}
        <section className="demo-section">
          <h2>2. Reusable Card Component</h2>
          <div className="card-grid">
            <Card
              category="Crypto & Mesh"
              title="P2P Mesh Messenger"
              subtitle="Flutter / Dart / Security"
              description="Zero-internet decentralized mesh messenger with X25519 ECDH key exchange and AES-256-GCM authenticated encryption."
            >
              <Button variant="outline" size="sm">View Details</Button>
            </Card>

            <Card
              category="Smart City & Healthcare"
              title="UrbanPulse & MedRover AI"
              subtitle="Three.js / Chart.js / Netlify"
              description="3D geographic mesh traffic optimizer combined with a rural digital health portal and diagnostics chatbot."
            >
              <Button variant="outline" size="sm">View Details</Button>
            </Card>

            <Card
              category="Geo-Monitoring"
              title="HydroGuard Sentinel"
              subtitle="Leaflet.js / Canvas API"
              description="Early warning hazard monitoring dashboard calculating live Regional Hazard Index (RHI) for Himalayan hydropower."
            >
              <Button variant="outline" size="sm">View Details</Button>
            </Card>
          </div>
        </section>

        {/* 4. Form Component Demo */}
        <section className="demo-section">
          <h2>3. Reusable Form Component</h2>
          <Form
            title="Get in Touch"
            fields={[
              { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your name', required: true },
              { name: 'email', label: 'Email Address', type: 'email', placeholder: 'hafsa@example.com', required: true },
              { name: 'message', label: 'Your Message', type: 'textarea', placeholder: 'Type your message here...', required: true }
            ]}
            onSubmit={handleFormSubmit}
          />
        </section>
      </main>

      {/* 5. Footer Component */}
      <Footer
        copyrightText="© 2026 Hafsa Aimen — CSE GNDEC Bidar. React Components Practice Assignment."
        socialLinks={[
          { label: 'GitHub', href: 'https://github.com' },
          { label: 'LinkedIn', href: 'https://linkedin.com' },
          { label: 'Portfolio HTML', href: '/' }
        ]}
      />
    </div>
  );
}

export default App;
