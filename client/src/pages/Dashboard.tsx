import { useAuth } from "@/hooks/use-auth";
import { useInvestments, useTransactions, useWithdraw } from "@/hooks/use-investments";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Navbar from "@/components/layout/Navbar";
import { Link } from "wouter";
import { Plus, ArrowDownLeft, ArrowUpRight, Wallet, History, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const { data: investments } = useInvestments();
  const { data: transactions } = useTransactions();
  const { mutate: withdraw } = useWithdraw();
  const { toast } = useToast();
  
  const [ngnAmount, setNgnAmount] = useState<string>("");
  const [usdValue, setUsdValue] = useState<string>("0.00");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);

  // Mock currency conversion
  const EXCHANGE_RATE = 1500; // 1 USD = 1500 NGN

  useEffect(() => {
    if (user?.id) {
      // Simulate welcome bonus notification on first load
      const hasSeenBonus = localStorage.getItem(`bonus_${user.id}`);
      if (!hasSeenBonus) {
        toast({
          title: "Welcome Bonus!",
          description: "A welcome bonus has been added to your potential earnings.",
          duration: 5000,
        });
        localStorage.setItem(`bonus_${user.id}`, "true");
      }
    }
  }, [user, toast]);

  const handleCurrencyChange = (val: string) => {
    setNgnAmount(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setUsdValue((num / EXCHANGE_RATE).toFixed(2));
    } else {
      setUsdValue("0.00");
    }
  };

  const handleWithdraw = () => {
    if (!user) return;
    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({ title: "Invalid amount", variant: "destructive" });
      return;
    }
    if (amount > Number(user.balance)) {
      toast({ title: "Insufficient funds", variant: "destructive" });
      return;
    }

    withdraw({
      userId: user.id,
      amount: amount.toString(), // Keep as string for decimal type
      type: "withdrawal",
      status: "pending"
    });
    setIsWithdrawOpen(false);
  };

  if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
  if (!user) return <div className="flex h-screen items-center justify-center">Please log in</div>;

  const totalActiveInvestments = investments?.filter(i => i.status === 'active').length || 0;
  
  // Ticker content
  const tickerItems = [
    "User John D. invested $500",
    "User Sarah M. withdrew $120",
    "User Mike T. invested $1,000",
    "User Alex R. received $400 payout",
    "User Emily W. joined Tesla King",
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Live Ticker */}
      <div className="bg-slate-900 text-white py-2 overflow-hidden border-b border-slate-800">
        <div className="animate-ticker flex space-x-12 px-4">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="text-sm font-medium text-blue-200 inline-block">⚡ {item}</span>
          ))}
        </div>
      </div>

      <div className="container px-4 py-8 mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.username} 👋</p>
          </div>
          <div className="flex gap-3">
             <Link href="/invest">
              <Button className="bg-primary hover:bg-blue-700 shadow-lg shadow-primary/20">
                <Plus className="mr-2 h-4 w-4" /> Start Investment
              </Button>
            </Link>
            
            <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700">
                  <ArrowDownLeft className="mr-2 h-4 w-4" /> Withdraw
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Withdraw Funds</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Amount ({user.currency})</label>
                    <Input 
                      type="number" 
                      value={withdrawAmount} 
                      onChange={(e) => setWithdrawAmount(e.target.value)} 
                      placeholder="0.00"
                    />
                    <p className="text-xs text-muted-foreground">Available balance: {user.currency === 'USD' ? '$' : '₦'}{user.balance}</p>
                  </div>
                  <Button className="w-full bg-primary" onClick={handleWithdraw}>Confirm Withdrawal</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl border-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-100 uppercase tracking-wider">Total Invested</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold flex items-center">
                <Wallet className="mr-3 h-8 w-8 opacity-50" />
                {user.currency === 'USD' ? '$' : '₦'}{user.totalInvested}
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-md border border-slate-100">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Returns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-600 flex items-center">
                <TrendingUp className="mr-3 h-8 w-8 text-green-200" />
                {user.currency === 'USD' ? '$' : '₦'}{user.totalReturns}
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-md border border-slate-100">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Active Plans</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-slate-800 flex items-center">
                <History className="mr-3 h-8 w-8 text-slate-200" />
                {totalActiveInvestments}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Transactions Table */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                {transactions && transactions.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.map((tx) => (
                        <TableRow key={tx.id}>
                          <TableCell className="font-medium capitalize flex items-center gap-2">
                            {tx.type === 'deposit' ? <ArrowUpRight className="h-4 w-4 text-green-500" /> : <ArrowDownLeft className="h-4 w-4 text-red-500" />}
                            {tx.type}
                          </TableCell>
                          <TableCell>{user.currency === 'USD' ? '$' : '₦'}{tx.amount}</TableCell>
                          <TableCell>
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                              tx.status === 'approved' ? 'bg-green-100 text-green-700' : 
                              tx.status === 'rejected' ? 'bg-red-100 text-red-700' : 
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {tx.status}
                            </span>
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {new Date(tx.date!).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No transactions yet. Start investing today!
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Currency Converter */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Currency Converter</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Nigerian Naira (NGN)</label>
                  <Input 
                    type="number" 
                    value={ngnAmount} 
                    onChange={(e) => handleCurrencyChange(e.target.value)}
                    placeholder="Enter amount in NGN"
                  />
                </div>
                <div className="flex justify-center">
                  <div className="bg-slate-100 p-2 rounded-full">
                    <ArrowDownLeft className="h-5 w-5 text-slate-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">US Dollar (USD)</label>
                  <div className="text-2xl font-bold p-3 bg-slate-50 rounded-lg border border-slate-200">
                    ${usdValue}
                  </div>
                </div>
                <p className="text-xs text-center text-muted-foreground mt-2">
                  Approximate rate: ₦{EXCHANGE_RATE} = $1.00
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
