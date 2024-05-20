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
      <main className="flex flex-1 flex-col gap-4 p-4 h-full md:gap-8 md:p-6">
        <Card>
          <CardHeader>
            <CardTitle>All Loans</CardTitle>
            <CardDescription>
              View a list of all the loans in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Borrower</TableHead>
                  <TableHead>Loan Amount</TableHead>
                  <TableHead>Interest Rate</TableHead>
                  <TableHead>Repayment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>John Doe</TableCell>
                  <TableCell>$10,000</TableCell>
                  <TableCell>8%</TableCell>
                  <TableCell>Monthly</TableCell>
                  <TableCell>
                    <Badge variant="success">Approved</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="icon" variant="outline">
                      <EyeIcon />
                      <span className="sr-only">View Loan</span>
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Jane Smith</TableCell>
                  <TableCell>$15,000</TableCell>
                  <TableCell>7%</TableCell>
                  <TableCell>Quarterly</TableCell>
                  <TableCell>
                    <Badge variant="warning">Pending</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="icon" variant="outline">
                      <EyeIcon />
                      <span className="sr-only">View Loan</span>
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Bob Johnson</TableCell>
                  <TableCell>$20,000</TableCell>
                  <TableCell>9%</TableCell>
                  <TableCell>Yearly</TableCell>
                  <TableCell>
                    <Badge variant="danger">Rejected</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="icon" variant="outline">
                      <EyeIcon />
                      <span className="sr-only">View Loan</span>
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </>
  );
};

export default CreateNewLoanPage;
