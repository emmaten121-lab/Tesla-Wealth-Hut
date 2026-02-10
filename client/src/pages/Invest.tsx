import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { usePlans, useCreateInvestment } from "@/hooks/use-investments";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import Navbar from "@/components/layout/Navbar";
import { CheckCircle2, Copy, Wallet, Banknote, Building2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const COMPANIES = [
  { id: "tesla", name: "Tesla", icon: "🚗" },
  { id: "apple", name: "Apple", icon: "🍎" },
  { id: "meta", name: "Meta", icon: "♾️" },
  { id: "tecno", name: "Tecno", icon: "📱" },
  { id: "infinix", name: "Infinix", icon: "📱" },
];

const AMOUNTS = [15, 30, 40, 50];

const BANK_DETAILS = {
  accountName: "Micah Kingsley",
  bankName: "Wells Fargo",
  accountNumber: "40630298619226796",
  accountType: "Checking",
  routingNumber: "121000248",
  address: "651 N Broad St, Suite 206, Middletown, 19709 Delaware, US"
};

const WALLET_DETAILS = {
  BTC: "bc1q633x99praax0xrawharug2c4zlftwcemwsnvfm",
  SOL: "3YE7nhESeMj6PP6XuxQRAskM4StT7o5MNVVRXWnpRhjz",
  ETH: "0x05E2f0E62943E3D3F1DBE9F5e09442c0c341e6B8",
  USDT_ERC20: "0x05E2f0E62943E3D3F1DBE9F5e09442c0c341e6B8",
  USDT_TRC20: "TWXuzoLPGkHCSJSKMCgwApsRS7iTgrKE2r"
};

export default function Invest() {
  const { user } = useAuth();
  const { data: plans } = usePlans();
  const { mutate: createInvestment, isPending } = useCreateInvestment();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [step, setStep] = useState(1);
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "wallet">("cash");
  const [amount, setAmount] = useState<string>("");
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: `${label} copied to clipboard.` });
  };

  const handleSubmit = () => {
    if (!user || !selectedPlanId) return;
    
    createInvestment({
      userId: user.id,
      planId: selectedPlanId,
      company: COMPANIES.find(c => c.id === selectedCompany)?.name || "Unknown",
      amount: amount,
      paymentMethod: paymentMethod,
    }, {
      onSuccess: () => {
        setLocation("/dashboard");
      }
    });
  };

  // Auto-select plan based on amount
  const handleAmountChange = (val: string) => {
    setAmount(val);
    const num = parseFloat(val);
    if (!plans || isNaN(num)) return;
    
    // Find the highest plan that fits the amount
    // Bronze: 15, Silver: 30, Investor: 40, Gold: 50
    // Logic: If >= 50 -> Gold, else if >= 40 -> Investor...
    const sortedPlans = [...plans].sort((a, b) => b.minAmount - a.minAmount);
    const matchedPlan = sortedPlans.find(p => num >= p.minAmount);
    
    if (matchedPlan) {
      setSelectedPlanId(matchedPlan.id);
    } else if (sortedPlans.length > 0) {
      // Default to smallest plan if amount is lower than minimum (validation will happen elsewhere or we assume it falls into lowest bucket)
       setSelectedPlanId(sortedPlans[sortedPlans.length-1].id);
    }
  };

  if (!user) return <div className="p-8 text-center">Please log in first.</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="container px-4 py-8 mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold mb-8 text-center">New Investment</h1>
        
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2 text-sm font-medium text-slate-500">
            <span className={step >= 1 ? "text-primary" : ""}>Company</span>
            <span className={step >= 2 ? "text-primary" : ""}>Amount & Method</span>
            <span className={step >= 3 ? "text-primary" : ""}>Payment</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Select a Company</CardTitle>
              <CardDescription>Choose the company portfolio you want to invest in.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {COMPANIES.map((company) => (
                  <div 
                    key={company.id}
                    onClick={() => setSelectedCompany(company.id)}
                    className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all hover:bg-slate-50 ${
                      selectedCompany === company.id ? "border-primary bg-blue-50" : "border-slate-100"
                    }`}
                  >
                    <span className="text-4xl">{company.icon}</span>
                    <span className="font-semibold">{company.name}</span>
                    {selectedCompany === company.id && <CheckCircle2 className="h-5 w-5 text-primary absolute top-2 right-2" />}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <Button disabled={!selectedCompany} onClick={() => setStep(2)} className="w-full md:w-auto">
                  Next Step
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Investment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Choose Amount ({user.currency})</Label>
                <div className="flex flex-wrap gap-3">
                  {AMOUNTS.map((amt) => (
                    <Button 
                      key={amt} 
                      variant={amount === amt.toString() ? "default" : "outline"}
                      onClick={() => handleAmountChange(amt.toString())}
                    >
                      {amt}
                    </Button>
                  ))}
                </div>
                <Input 
                  type="number" 
                  placeholder="Or enter custom amount" 
                  value={amount} 
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className="mt-2"
                />
              </div>

              <div className="space-y-3">
                <Label>Payment Method</Label>
                <RadioGroup value={paymentMethod} onValueChange={(val) => setPaymentMethod(val as "cash" | "wallet")}>
                  <div className={`flex items-center space-x-2 border p-4 rounded-lg cursor-pointer hover:bg-slate-50 ${paymentMethod === 'cash' ? 'border-primary bg-blue-50' : ''}`}>
                    <RadioGroupItem value="cash" id="cash" />
                    <Label htmlFor="cash" className="flex items-center cursor-pointer flex-1">
                      <Banknote className="mr-2 h-5 w-5 text-green-600" />
                      Cash / Bank Transfer
                    </Label>
                  </div>
                  <div className={`flex items-center space-x-2 border p-4 rounded-lg cursor-pointer hover:bg-slate-50 ${paymentMethod === 'wallet' ? 'border-primary bg-blue-50' : ''}`}>
                    <RadioGroupItem value="wallet" id="wallet" />
                    <Label htmlFor="wallet" className="flex items-center cursor-pointer flex-1">
                      <Wallet className="mr-2 h-5 w-5 text-orange-500" />
                      Crypto Wallet
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button disabled={!amount || !selectedPlanId} onClick={() => setStep(3)}>Next Step</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Confirm Payment</CardTitle>
              <CardDescription>
                Please transfer exactly <span className="font-bold text-primary">{user.currency === 'USD' ? '$' : '₦'}{amount}</span> to the details below.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {paymentMethod === 'cash' ? (
                <div className="space-y-4 bg-slate-50 p-6 rounded-lg border">
                  <h3 className="font-bold flex items-center"><Building2 className="mr-2 h-5 w-5" /> Bank Details</h3>
                  <div className="grid gap-4 text-sm">
                    {[
                      { label: "Account Name", value: BANK_DETAILS.accountName },
                      { label: "Bank Name", value: BANK_DETAILS.bankName },
                      { label: "Account Number", value: BANK_DETAILS.accountNumber },
                      { label: "Routing Number", value: BANK_DETAILS.routingNumber },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between items-center border-b pb-2 last:border-0">
                        <span className="text-muted-foreground">{item.label}</span>
                        <div className="flex items-center font-mono font-medium">
                          {item.value}
                          <Button variant="ghost" size="icon" className="h-6 w-6 ml-2" onClick={() => handleCopy(item.value, item.label)}>
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <div className="mt-2 text-xs text-muted-foreground bg-yellow-50 p-2 rounded border border-yellow-200">
                      Address: {BANK_DETAILS.address}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 bg-slate-50 p-6 rounded-lg border">
                  <h3 className="font-bold flex items-center"><Wallet className="mr-2 h-5 w-5" /> Wallet Addresses</h3>
                  <div className="space-y-4">
                    {Object.entries(WALLET_DETAILS).map(([key, value]) => (
                      <div key={key}>
                        <label className="text-xs font-bold text-muted-foreground mb-1 block">{key.replace('_', ' ')}</label>
                        <div className="flex gap-2">
                          <Input readOnly value={value} className="font-mono text-xs bg-white" />
                          <Button variant="outline" size="icon" onClick={() => handleCopy(value, key)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-6 mt-4 border-t">
                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                <Button className="bg-primary hover:bg-blue-700 w-1/2" onClick={handleSubmit} disabled={isPending}>
                  {isPending ? "Processing..." : "I Have Made Payment"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
