import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ArrowRight, Shield, Zap, RefreshCw, Smartphone } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useState } from "react";
import AuthModal from "@/components/auth/AuthModal";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const handleGetStarted = () => {
    if (user) {
      setLocation("/dashboard");
    } else {
      setIsAuthOpen(true);
    }
  };

  const plans = [
    { name: "Bronze", price: 15, color: "border-orange-400" },
    { name: "Silver", price: 30, color: "border-gray-400" },
    { name: "Investor", price: 40, color: "border-blue-500" },
    { name: "Gold", price: 50, color: "border-yellow-500" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6">
                Grow Your Wealth with <span className="text-primary">Future Investments</span> by <span className="text-red-600">Tesla</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                Join the revolution of automated trading. Secure, fast, and reliable returns powered by next-generation financial technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-primary text-white hover:bg-blue-700 shadow-lg hover:shadow-primary/25 h-14 px-8 text-lg rounded-full"
                  onClick={handleGetStarted}
                >
                  Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="h-14 px-8 text-lg rounded-full border-2 hover:bg-secondary"
                  onClick={() => document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" })}
                >
                  View Plans
                </Button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* Abstract decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl -z-10 opacity-50" />
              
              {/* Use Unsplash image for Hero visual */}
              {/* business finance technology stock market */}
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://pixabay.com/get/gdaaaf3c6a6dbbefe9f77d1bf8622dd0e2db734729f343e17315dcfb341ee0c7662b34510f6872b29aa2276f1c447cbd47c9e4378d2b5fafad82ec9cdb01883b8_1280.jpg" 
                  alt="Investment Growth" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce duration-[3000ms]">
                <div className="bg-green-100 p-2 rounded-full text-green-600">
                  <RefreshCw className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">+40% Return</p>
                  <p className="text-xs text-gray-500">In just 24 hours</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Tesla King?</h2>
            <p className="text-muted-foreground">We combine innovative technology with financial expertise to deliver a superior investment experience.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-primary">
                  <Shield className="h-6 w-6" />
                </div>
                <CardTitle>Secure & Safe</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Your funds are protected with state-of-the-art encryption and security protocols. We prioritize the safety of your assets above all else.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4 text-red-600">
                  <RefreshCw className="h-6 w-6" />
                </div>
                <CardTitle>Transparent Returns</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  No hidden fees. Track your investments in real-time and see exactly how your portfolio is performing with our clear dashboard.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 text-green-600">
                  <Zap className="h-6 w-6" />
                </div>
                <CardTitle>Fast Payouts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Withdraw your earnings instantly. Our automated system processes payout requests 24/7 so you always have access to your money.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Investment Plans</h2>
            <p className="text-muted-foreground">Choose the plan that fits your budget and start earning 40% returns in 24 hours.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <Card key={plan.name} className={`relative border-2 ${plan.color} hover:shadow-2xl hover:-translate-y-2 transition-all duration-300`}>
                <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  24 HOURS
                </div>
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <div className="mt-4 flex items-baseline justify-center text-5xl font-extrabold tracking-tight text-gray-900">
                    ${plan.price}
                  </div>
                  <CardDescription>Minimum Investment</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <ul className="mt-6 space-y-4">
                    <li className="flex items-center justify-center">
                      <Check className="h-5 w-5 text-green-500 mr-2" />
                      <span className="font-bold text-lg text-green-600">40% ROI</span>
                    </li>
                    <li className="flex items-center justify-center text-muted-foreground">
                      <Check className="h-5 w-5 text-green-500 mr-2" />
                      Instant Withdrawal
                    </li>
                    <li className="flex items-center justify-center text-muted-foreground">
                      <Check className="h-5 w-5 text-green-500 mr-2" />
                      24/7 Support
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-primary hover:bg-blue-700" onClick={handleGetStarted}>
                    Invest Now
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900 text-white">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
              <p className="text-slate-300 mb-8 text-lg">
                Have questions about our investment plans? Our team of experts is ready to help you navigate your financial journey.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Smartphone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold">Email Support</h4>
                    <p className="text-slate-400">futureinvestments39@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">
                    <Zap className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold">Instant Support</h4>
                    <p className="text-slate-400">Live chat available 24/7</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm text-white">
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
                <CardDescription className="text-slate-400">We'll get back to you within 24 hours.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <input className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <input className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="your@email.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <textarea className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-primary min-h-[120px]" placeholder="How can we help you?" />
                  </div>
                  <Button className="w-full bg-primary hover:bg-blue-600">Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}
