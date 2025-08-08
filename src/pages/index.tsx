import React from 'react';
import Link from 'next/link';

const Home = () => (
  <div style={{ padding: 20 }}>
    <h1>Welcome to EnergiSensei</h1>
    <nav>
      <ul>
        <li>
          <Link href="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link href="/devices">Devices</Link>
        </li>
      </ul>
    </nav>
  </div>
);

export default Home;
