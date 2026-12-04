import { Link } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FitText } from "@/components/FitText";

const questions = [
  { question: "Do I need to tell GeeVee what to do?", answer: "No. GeeVee works proactively in the background across your database, calls, meetings and enquiries. It identifies opportunities, prepares the work and brings items to you for approval." },
  { question: "How does GeeVee help me win more business?", answer: "GeeVee is designed to continuously analyse your database, property information and customer activity to surface potential seller opportunities, match buyers to properties and prepare timely follow-ups." },
  { question: "Do I have to replace my existing real estate systems?", answer: "No. GeeVee is being designed to work alongside your existing real estate systems so you can adopt a smarter way of working without rebuilding your business around another piece of software." },
  { question: "Does GeeVee send anything without me?", answer: "No. GeeVee does the preparation in the background, but messages to clients are drafted for your approval before sending." },
  { question: "What does it cost?", answer: "Waitlist members receive pricing details when our team gets in touch." },
  { question: "Does it work on my phone?", answer: "Yes, the full assistant works on mobile." },
];

export function LandingFAQ() {
  return (
    <section id="faq" className="border-t border-border/70 bg-card px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <FitText className="font-display text-3xl font-extrabold sm:text-4xl">A few things you might be wondering.</FitText>
        <Accordion type="single" collapsible className="mt-8">
          {questions.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="py-5 text-base font-semibold">{question}</AccordionTrigger>
              <AccordionContent className="text-base leading-7 text-muted-foreground">{answer}</AccordionContent>
            </AccordionItem>
          ))}
          <AccordionItem value="privacy">
            <AccordionTrigger className="py-5 text-base font-semibold">Where does my data go?</AccordionTrigger>
            <AccordionContent className="text-base leading-7 text-muted-foreground">
              Your data stays yours; see our <Link to="/privacy" className="font-medium text-primary underline underline-offset-4">privacy policy</Link>.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
