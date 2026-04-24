/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-premium-dark selection:bg-white selection:text-premium-dark">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
      </main>
      <Footer />
    </div>
  );
}

