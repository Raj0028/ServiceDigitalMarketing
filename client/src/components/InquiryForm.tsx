import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema, type InsertInquiry } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { CheckCircle, Clock, Mail, Phone } from "lucide-react";

interface InquiryFormProps {
  platform: string;
  onSubmit: (data: InsertInquiry) => void;
}

export default function InquiryForm({ platform, onSubmit }: InquiryFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      contactNumber: "",
      country: "",
      email: "",
      message: "",
      platform: platform,
    },
  });

  const handleSubmit = async (data: InsertInquiry) => {
    setIsSubmitting(true);
    console.log("Form submitted:", data);
    setTimeout(() => {
      onSubmit(data);
      setIsSubmitting(false);
    }, 1000);
  };

  const countries = [
    "United States", "Canada", "United Kingdom", "Australia", "New Zealand",
    "Germany", "France", "Spain", "Italy", "Netherlands", "Singapore",
    "India", "Japan", "South Korea", "Brazil", "Mexico", "Other"
  ];

  return (
    <section className="py-20 px-6 bg-background" id="contact">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-form-heading">
              Get Started with {platform}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Fill out the form and our {platform} specialists will get back to you within 24 hours with a customized strategy for your business.
            </p>

            <Card className="p-6 mb-6">
              <h3 className="font-semibold text-card-foreground mb-4">What to Expect:</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-chart-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-card-foreground">Free Consultation</div>
                    <div className="text-sm text-muted-foreground">Strategic planning session with our experts</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="h-5 w-5 text-chart-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-card-foreground">24-Hour Response</div>
                    <div className="text-sm text-muted-foreground">Quick turnaround on all inquiries</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail className="h-5 w-5 text-chart-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-card-foreground">Custom Strategy</div>
                    <div className="text-sm text-muted-foreground">Tailored campaign recommendations</div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>Prefer to talk? We're here to help anytime.</span>
            </div>
          </div>

          <Card className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Your full name" {...field} data-testid="input-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="you@company.com" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contactNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone *</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 (555) 123-4567" {...field} data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-country">
                            <SelectValue placeholder="Select your country" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem key={country} value={country}>
                              {country}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tell Us About Your Business *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Please describe your business, your advertising goals, and what you're looking for in terms of support. The more details you provide, the better we can help you."
                          className="min-h-32 resize-none"
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full"
                  disabled={isSubmitting}
                  data-testid="button-submit"
                >
                  {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                </Button>
              </form>
            </Form>
          </Card>
        </div>
      </div>
    </section>
  );
}
