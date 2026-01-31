import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Home from './pages/Home.jsx'
import QuoteResults from './pages/QuoteResults.jsx'
import Payment from './pages/Payment.jsx'

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-gray-50">
                <Header />
                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/quote-results" element={<QuoteResults />} />
                        <Route path="/payment" element={<Payment />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    )
}

export default App
