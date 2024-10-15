import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CardTitle,
  CardDescription,
  CardHeader,
  CardContent,
  Card,
} from "@/components/ui/card";
import { ModeToggle } from "@/utils/modeToggler";
import ProfilePage from "../profile/page";
import ResetPasswordPage from "@/app/(auth)/resetpassword";

const AccountPage: React.FC = () => {
  return (
    <main className="grid lg:grid-cols-2 pl-6">
      <ProfilePage />
      <div>
        <CardHeader className="pb-4">
          <CardTitle>Settings</CardTitle>
          <CardDescription>
            Manage your account security settings.
          </CardDescription>
        </CardHeader>
        <Accordion type="single" collapsible className="w-full p-4 md:p-6">
          <AccordionItem value="item-1">
            <AccordionTrigger>Reset Password</AccordionTrigger>
            <AccordionContent>
              <ResetPasswordPage />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border-b-0">
            <AccordionTrigger>Preferences</AccordionTrigger>
            <AccordionContent className="flex items-center justify-between">
              <h3>
                Screen Appearance{" "}
                <span className="text-sm">(dark or light mode)</span>
              </h3>
              <ModeToggle />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </main>
  );
};

export default AccountPage;
