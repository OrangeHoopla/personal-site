import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const items = [
  {
    value: "Work Experience",
    trigger: "Work Experience",
    content:
      "Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices.",
  },
  {
    value: "Skills",
    trigger: "Skills",
    content:
      "Control your privacy settings and security preferences. Enable two-factor authentication, manage connected devices, review active sessions, and configure data sharing preferences. You can also download your data or delete your account.",
  },
  {
    value: "Education",
    trigger: "Education",
    content:
      "View your current plan, payment history, and upcoming invoices. Update your payment method, change your subscription tier, or cancel your subscription.",
  },
]

export default function Resume() {

  
  return (
  <div className='w-full mx-auto'>
    <div className='flex content-start flex-wrap min-h-screen items-left w-2/5 font-sans  sm:justify-start px-11 '>

        <Navbar />

          <p className="font-mono text-sm pb-9">
            While I’m fully occupied with my current projects and not looking for a move,
            I’m always interested in talking shop or looking at a truly unique engineering challenge.
            If you're building something with spatial AI or hardware-software integration,
            consider this my digital handshake.
          </p>

          <Accordion multiple className="max-w-lg" defaultValue={["notifications"]}>
            {items.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.trigger}</AccordionTrigger>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          
        <Footer/>

      </div>
  </div>
  );
}