"use client";
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import CRM from '@animations/CRM.json';
import { LottiePlayer } from '@/components/ui/LottiePlayer';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormItem, FormMessage, Label, Input } from '@/components/ui/Form';

const schema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Enter a valid email'),
  message: z.string().min(10, 'Tell us a bit more'),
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
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <Form onSubmit={form.handleSubmit(onSubmit)}>
              <FormItem>
                <Label htmlFor="name">Name</Label>
                <Input id="name" {...form.register('name')} placeholder="Your name" />
                <FormMessage>{form.formState.errors.name?.message}</FormMessage>
              </FormItem>
              <FormItem>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" {...form.register('email')} placeholder="you@example.com" />
                <FormMessage>{form.formState.errors.email?.message}</FormMessage>
              </FormItem>
              <FormItem>
                <Label htmlFor="message">Message</Label>
                <Input id="message" {...form.register('message')} placeholder="How can we help?" />
                <FormMessage>{form.formState.errors.message?.message}</FormMessage>
              </FormItem>
              <Button>Send message</Button>
            </Form>
            <div className="flex justify-center md:justify-end">
              <LottiePlayer json={CRM as unknown as object} className="h-64 w-64" />
            </div>
          </div>
        </Section>
      </Container>
    </div>
  );
}


