import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CardTitle,
  CardDescription,
  CardHeader,
  CardContent,
  CardFooter,
  Card,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  TableHead,
  TableRow,
  TableHeader,
  TableCell,
  TableBody,
  Table,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { EyeIcon } from "lucide-react";

const CreateNewLoanPage = () => {
  return (
    <>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        <div className="grid">
          <Card>
            <CardHeader>
              <CardTitle>Loan Requests</CardTitle>
              <CardDescription>
                View a list of all the loan requests received.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Borrower</TableHead>
                    <TableHead>Loan Amount</TableHead>
                    <TableHead>Interest Rate</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Alice Wilson</TableCell>
                    <TableCell>$8,000</TableCell>
                    <TableCell>7.5%</TableCell>
                    <TableCell>
                      <Badge variant="warning">Pending</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="icon" variant="outline">
                        <EyeIcon />
                        <span className="sr-only">View Request</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Michael Brown</TableCell>
                    <TableCell>$12,000</TableCell>
                    <TableCell>8%</TableCell>
                    <TableCell>
                      <Badge variant="success">Approved</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="icon" variant="outline">
                        <EyeIcon />
                        <span className="sr-only">View Request</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Sarah Davis</TableCell>
                    <TableCell>$18,000</TableCell>
                    <TableCell>9%</TableCell>
                    <TableCell>
                      <Badge variant="danger">Rejected</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="icon" variant="outline">
                        <EyeIcon />
                        <span className="sr-only">View Request</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Loan Process Tracking</CardTitle>
              <CardDescription>
                View the status of the loan process from application to
                approval.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Application Received
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      May 1, 2023
                    </div>
                  </div>
                  <Badge variant="success">Completed</Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Application Review
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      May 5, 2023
                    </div>
                  </div>
                  <Badge variant="success">Completed</Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="text-sm font-medium">Approval</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      May 10, 2023
                    </div>
                  </div>
                  <Badge variant="success">Completed</Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="text-sm font-medium">Funding</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      May 15, 2023
                    </div>
                  </div>
                  <Badge variant="success">Completed</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Loan Details</CardTitle>
              <CardDescription>
                View the details of a specific loan.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium">Borrower</div>
                    <div className="text-base font-semibold">John Doe</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium">Loan Amount</div>
                    <div className="text-base font-semibold">$10,000</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium">Interest Rate</div>
                    <div className="text-base font-semibold">8%</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium">
                      Repayment Schedule
                    </div>
                    <div className="text-base font-semibold">Monthly</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium">Loan Status</div>
                    <div className="text-base font-semibold">
                      <Badge variant="success">Approved</Badge>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium">Disbursement Date</div>
                    <div className="text-base font-semibold">May 15, 2023</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium">Next Payment Due</div>
                    <div className="text-base font-semibold">June 15, 2023</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium">Total Repayment</div>
                    <div className="text-base font-semibold">$10,666.67</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
};

export default CreateNewLoanPage;
