"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { generateContactMessage } from "@/ai/flows/generate-contact-message";
import { saveContactMessage } from "@/services/firestore";
import { Wand2, Send, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().optional(),
  messagePurpose: z.string().min(10, { message: "Purpose must be at least 10 characters." }),
  additionalDetails: z.string().optional(),
  draftMessage: z.string().min(20, { message: "Message must be at least 20 characters." }),
});

export function ContactForm() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      messagePurpose: "",
      additionalDetails: "",
      draftMessage: "",
    },
  });

  const handleGenerateMessage = async () => {
    const { name, email, company, messagePurpose, additionalDetails } = form.getValues();
    if (!name || !email || !messagePurpose) {
      toast({
        title: "Missing Information",
        description: "Please fill in your name, email, and the purpose of your message before generating a draft.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateContactMessage({
        name,
        email,
        company,
        messagePurpose,
        additionalDetails,
      });
      form.setValue("draftMessage", result.draftMessage, { shouldValidate: true });
      toast({
        title: "Message Drafted!",
        description: "The AI has generated a message for you. Review and edit it below.",
      });
    } catch (error) {
      toast({
        title: "Error Generating Message",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };
  
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      await saveContactMessage({
        name: values.name,
        email: values.email,
        company: values.company,
        message: values.draftMessage,
      });
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out! I'll get back to you soon.",
      });
      form.reset();
    } catch (error) {
       toast({
        title: "Error Sending Message",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="p-6 md:p-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Alex Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="alex.doe@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="Acme Inc." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="messagePurpose"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Purpose of Message</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Job opportunity, collaboration, question" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="additionalDetails"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Additional Details (Optional)</FormLabel>
                <FormControl>
                  <Textarea placeholder="Any other key information to include in the message." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="relative">
            <Button type="button" variant="outline" onClick={handleGenerateMessage} disabled={isGenerating} className="w-full">
              {isGenerating ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              {isGenerating ? "Generating..." : "Generate Draft with AI"}
            </Button>
          </div>
          
          <FormField
            control={form.control}
            name="draftMessage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Message</FormLabel>
                <FormControl>
                  <Textarea placeholder="Your message will be drafted here after you click the AI generator button." className="min-h-[150px]" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isSubmitting} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            {isSubmitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-2 h-4 w-4" />
            )}
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </Form>
    </Card>
  );
}
