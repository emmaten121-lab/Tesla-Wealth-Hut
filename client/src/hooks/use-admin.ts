import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useAdminStats() {
  return useQuery({
    queryKey: [api.admin.stats.path],
    queryFn: async () => {
      const res = await fetch(api.admin.stats.path);
      if (res.status === 403) throw new Error("Unauthorized");
      if (!res.ok) throw new Error("Failed to fetch admin stats");
      return api.admin.stats.responses[200].parse(await res.json());
    },
    retry: false,
  });
}

export function useAdminTransactions() {
  return useQuery({
    queryKey: [api.admin.transactions.path],
    queryFn: async () => {
      const res = await fetch(api.admin.transactions.path);
      if (!res.ok) throw new Error("Failed to fetch transactions");
      return api.admin.transactions.responses[200].parse(await res.json());
    },
  });
}

export function useApproveTransaction() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = api.admin.approveTransaction.path.replace(":id", String(id));
      const res = await fetch(url, {
        method: "POST",
      });
      if (!res.ok) throw new Error("Failed to approve transaction");
      return api.admin.approveTransaction.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.admin.transactions.path] });
      queryClient.invalidateQueries({ queryKey: [api.admin.stats.path] });
      toast({ title: "Approved", description: "Transaction has been approved." });
    },
    onError: (err) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });
}
