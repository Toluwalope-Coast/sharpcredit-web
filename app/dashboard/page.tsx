// @/dashboard/pages.tsx

"use client";

import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTokenFromCookies } from "@/lib/cookies";
import { useEffect, useState } from "react";
import { getAllApiRequest, getSingleApiRequest } from "@/lib/apiRequest";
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

export default function Home() {
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingSpin, setLoadingSpin] = useState<boolean>(false);
  const [loanData, setLoanData] = useState<any[]>([]);
  const [loanHistory, setLoanHistory] = useState<any>(null);
  const [remitaRequest, setRemitaRequest] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const token = getTokenFromCookies();
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

      if (!token || !isLoggedIn) {
        toast.error("Please log in.");
        router.push("/login");
        return;
      }

      const daysUntilExpiry = getTokenExpiryInDays(token);
      if (daysUntilExpiry === 0) {
        toast.error("Session expired. Please log in again.");
        localStorage.removeItem("isLoggedIn");
        router.push("/login");
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Fetch loan data
        const data = await getAllApiRequest("/api/loans/me/", token);
        setLoanData(data.slice(0, 5)); // Show only the first 5 records

        // Fetch latest loan history
        const loanHistoryResponse = await getAllApiRequest(
          "/api/borrower/latest-loan-history",
          token
        );
        setLoanHistory(loanHistoryResponse.data); // Use the `data` field from response

        // Fetch latest Remita Request
        const remitaRequestResponse = await getAllApiRequest(
          "/api/borrower/latest-maximum-eligible-offer",
          token
        );
        setRemitaRequest(remitaRequestResponse?.data); // Use the `data` field from response
      } catch (error) {
        console.error("Failed to fetch loan data:", error);
        setError("Failed to load loan data. Please log in.");
        toast.error("Failed to load loan data.");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token, router, remitaRequest]);

  const handleRefreshMaximumOffer = async () => {
    try {
      setLoadingSpin(true);
      const response = await getSingleApiRequest(
        "/api/borrower/latest-maximum-eligible-offer"
      );
      setRemitaRequest(response?.data); // Update the state with new data
      toast.success("New Maximum eligible offer refreshed successfully.");
    } catch (error) {
      console.error("Failed to refresh maximum eligible offer:", error);
      toast.error("Failed to refresh maximum eligible offer.");
    } finally {
      setLoadingSpin(false);
    }
  };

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
              <SlRefresh
                size={20}
                className={`cursor-pointer ${loadingSpin ? "spin" : ""}`} // Add spin class if loading
                onClick={handleRefreshMaximumOffer} // Add click handler
              />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <span className="text-[1.35rem]">&#x20A6;</span>
                {remitaRequest
                  ? remitaRequest.toLocaleString("en-NG", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
                  : "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">Amount</p>
            </CardContent>
          </Card>

          {/* Updated Latest Loan Request Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Latest Loan Request
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <span className="text-[1.35rem]">&#x20A6;</span>
                {loanHistory?.principal_amount
                  ? Number(loanHistory.principal_amount).toLocaleString(
                      "en-NG",
                      {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }
                    )
                  : "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">Amount</p>
            </CardContent>
          </Card>

          {/* Corrected Disbursement Status Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Latest Loan Request Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">
                {loanHistory?.disbursement_status || "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">Status</p>
            </CardContent>
          </Card>

          {/* Last Loan Monthly Repayment Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Last Loan Monthly Repayment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <span className="text-[1.35rem]">&#x20A6;</span>
                {loanHistory?.repayment_amount
                  ? Number(loanHistory.repayment_amount).toLocaleString(
                      "en-NG",
                      {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }
                    )
                  : "N/A"}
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
