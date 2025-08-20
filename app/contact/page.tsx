"use client";
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import ContactUs from '@animations/Contact-Us.json';
import { LottiePlayer } from '@/components/ui/LottiePlayer';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormItem, FormMessage, Label, Input, Textarea } from '@/components/ui/Form';

const schema = z.object({
  firstName: z.string().min(2, 'First name is too short'),
  lastName: z.string().min(2, 'Last name is too short'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
  company: z.string().min(2, 'Company name is too short'),
  subject: z.string().min(5, 'Subject is too short'),
  message: z.string().min(10, 'Please provide more details in your message'),
});

type FormValues = z.infer<typeof schema>;

export default function ContactPage() {
  const form = useForm<FormValues>({ resolver: zodResolver(schema) });
  const onSubmit = (values: FormValues) => {
    // eslint-disable-next-line no-console
    console.log('contact_submit', values);
    alert('Thanks! We will get back to you shortly.');
    form.reset();
  };
  return (
    <div>
      <div className="bg-gradient-brand py-12">
        <Container>
          <h1>Contact us</h1>
          <p className="mt-2 max-w-2xl text-gray-700">We’d love to hear from you. Tell us about your team and use case.</p>
        </Container>
      </div>
      <Container>
        <Section>
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <Form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormItem>
                  <Label htmlFor="firstName">First Name*</Label>
                  <Input id="firstName" {...form.register('firstName')} placeholder="John" />
                  <FormMessage>{form.formState.errors.firstName?.message}</FormMessage>
                </FormItem>
                <FormItem>
                  <Label htmlFor="lastName">Last Name*</Label>
                  <Input id="lastName" {...form.register('lastName')} placeholder="Doe" />
                  <FormMessage>{form.formState.errors.lastName?.message}</FormMessage>
                </FormItem>
              </div>
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormItem>
                  <Label htmlFor="email">Email Address*</Label>
                  <Input id="email" type="email" {...form.register('email')} placeholder="you@example.com" />
                  <FormMessage>{form.formState.errors.email?.message}</FormMessage>
                </FormItem>
                <FormItem>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" {...form.register('phone')} placeholder="+1 (555) 123-4567" />
                  <FormMessage>{form.formState.errors.phone?.message}</FormMessage>
                </FormItem>
              </div>
              
              <FormItem>
                <Label htmlFor="company">Company/Organization*</Label>
                <Input id="company" {...form.register('company')} placeholder="Your company name" />
                <FormMessage>{form.formState.errors.company?.message}</FormMessage>
              </FormItem>
              
              <FormItem>
                <Label htmlFor="subject">Subject*</Label>
                <Input id="subject" {...form.register('subject')} placeholder="What is this regarding?" />
                <FormMessage>{form.formState.errors.subject?.message}</FormMessage>
              </FormItem>
              
              <FormItem>
                <Label htmlFor="message">Message*</Label>
                <Textarea
                  id="message" 
                  {...form.register('message')} 
                  placeholder="Please provide details about your inquiry"
                  rows={5}
                />
                <FormMessage>{form.formState.errors.message?.message}</FormMessage>
              </FormItem>
              
              <div className="mt-6">
                <Button type="submit" className="w-full sm:w-auto">Send message</Button>
                <p className="mt-2 text-xs text-gray-500">* Required fields</p>
              </div>
            </Form>
            </div>
            
            <div className="flex justify-center md:justify-end">
              <LottiePlayer json={ContactUs as unknown as object} className="h-80 w-80" />
            </div>
          </div>
        </Section>
      </Container>
    </div>
  );
}


