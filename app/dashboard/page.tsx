// @/dashboard/pages.tsx

"use client";

import { useRouter } from "next/navigation"; // Use router for redirection
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTokenFromCookies } from "@/lib/cookies";
import { useEffect, useState } from "react";
import { getAllApiRequest } from "@/lib/apiRequest";
import { toast } from "react-toastify";
import LoadingSpinner from "./components/LoadingSpinner";
import { DataTable } from "./components/ui/custom/data-table";
import { SlRefresh } from "react-icons/sl";
import { formatDateTime } from "@/utils/dateTimeUtility";
import { Badge } from "@/components/ui/badge";
import { jwtDecode } from "jwt-decode";
import { getTokenExpiryInDays } from "@/utils/tokenExpiry";

// Token payload interface to decode token expiration
interface JwtPayload {
  exp: number;
}

// Define column configuration for DataTable
const columns = [
  {
    accessorKey: "id",
    header: "Loan ID",
  },
  {
    accessorKey: "phone_number",
    header: "Phone Number",
  },
  {
    accessorKey: "principal_amount",
    header: "Principal Amount",
    cell: (info: any) =>
      new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
      }).format(info.getValue()),
  },
  {
    accessorKey: "tenure",
    header: "Tenure",
  },
  {
    accessorKey: "interest_amount",
    header: "Interest Amount",
    cell: (info: any) =>
      new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
      }).format(info.getValue()),
  },
  {
    accessorKey: "processing_fee",
    header: "Processing Fee",
    cell: (info: any) =>
      new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
      }).format(info.getValue()),
  },
  {
    accessorKey: "disbursement_status",
    header: "Disbursement Status",
    cell: (info: any) => (
      <Badge variant={getBadgeVariant(info.getValue())}>
        {info.getValue()}
      </Badge>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: (info: any) => (
      <Badge variant={getBadgeVariant(info.getValue())}>
        {info.getValue()}
      </Badge>
    ),
  },
  {
    accessorKey: "disbursement_date",
    header: "Disbursement Date",
    cell: (info: any) => formatDateTime(info.getValue()),
  },
  {
    accessorKey: "mandate_reference",
    header: "Mandate Reference",
  },
  {
    accessorKey: "repayment_amount",
    header: "Repayment Amount",
    cell: (info: any) =>
      info.getValue()
        ? new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
          }).format(info.getValue())
        : "N/A",
  },
  {
    accessorKey: "total_repayment_amount",
    header: "Total Repayment Amount",
    cell: (info: any) =>
      new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
      }).format(info.getValue()),
  },
  {
    accessorKey: "repayment_frequency",
    header: "Repayment Frequency",
  },
  {
    accessorKey: "repayment_date",
    header: "Repayment Date",
    cell: (info: any) => formatDateTime(info.getValue()),
  },
  {
    accessorKey: "total_outstanding_amount",
    header: "Total Outstanding Amount",
    cell: (info: any) =>
      new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
      }).format(info.getValue()),
  },
  {
    accessorKey: "last_installment_date",
    header: "Last Installment Date",
    cell: (info: any) => formatDateTime(info.getValue()),
  },
  {
    accessorKey: "created_at",
    header: "Created Date",
    cell: (info: any) => formatDateTime(info.getValue()),
  },
  {
    accessorKey: "updated_at",
    header: "Updated Date",
    cell: (info: any) => formatDateTime(info.getValue()),
  },
];

const getBadgeVariant = (status: string) => {
  switch (status.toLowerCase()) {
    case "processing":
      return "warning"; // Orange for processing
    case "active":
      return "success"; // Green for active
    case "rejected":
      return "danger"; // Red for rejected
    default:
      return "default"; // Default for other statuses
  }
};

// Helper function to check if the token is expired
const isTokenExpired = (token: string): boolean => {
  const decoded: JwtPayload = jwtDecode(token);
  const currentTime = Math.floor(Date.now() / 1000);
  return decoded.exp < currentTime;
};

export default function Home() {
  const [loading, setLoading] = useState<boolean>(false);
  const [loanData, setLoanData] = useState<any[]>([]);
  const [loanCount, setLoanCount] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const token = getTokenFromCookies();
  const router = useRouter(); // For navigation

  useEffect(() => {
    const fetchData = async () => {
      const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

      if (!token || !isLoggedIn) {
        toast.error("Please log in.");
        router.push("/login"); // Redirect to login if no token or not logged in
        return;
      }

      // Check if the token has expired using the utility function
      const daysUntilExpiry = getTokenExpiryInDays(token);
      if (daysUntilExpiry === 0) {
        toast.error("Session expired. Please log in again.");
        localStorage.removeItem("isLoggedIn"); // Clear login state
        router.push("/login"); // Redirect to login if token is expired
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // If the token is valid, fetch loan data from the API
        const data = await getAllApiRequest("/api/loans/me/", token);
        setLoanData(data.slice(0, 5)); // Show only the first 5 records
        setLoanCount(data.length); // Store total count of loans
      } catch (error) {
        console.error("Failed to fetch loan data:", error);
        setError("Failed to load loan data. Please log in.");
        toast.error("Failed to load loan data.");
        router.push("/login"); // Redirect if fetching fails
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token, router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <section>
      <h2 className="text-3xl font-bold tracking-tight my-4 ml-8">Dashboard</h2>

      <div className="flex-1 space-y-4 md:pl-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Latest Maximum Eligible Offer
              </CardTitle>
              <SlRefresh size={20} className="spin" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <span className="text-[1.35rem]">&#x20A6;</span> 57,903.17
              </div>
              <p className="text-xs text-muted-foreground">Amount</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Latest Loan Request
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <span className="text-[1.35rem]">&#x20A6;</span> 23,500.37
              </div>
              <p className="text-xs text-muted-foreground">Amount</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Latest Loan Request
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">Disbursement Successful</div>
              <p className="text-xs text-muted-foreground">Status</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Last Loan Monthly Repayment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <span className="text-[1.35rem]">&#x20A6;</span> 17,500.37
              </div>
              <p className="text-xs text-muted-foreground">Amount</p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>Recent Loans</CardTitle>
              <CardDescription>Last 5 recent loans</CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable data={loanData} columns={columns} />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
