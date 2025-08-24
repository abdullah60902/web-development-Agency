"use client"

import type { Metadata } from 'next';
import { useFormState, useFormStatus } from 'react-dom';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

// Even though this is a client component, we can export metadata
export const metadata: Metadata = {
    title: 'Contact Us | DevAgency',
    description: 'Get in touch with DevAgency to discuss your project. Fill out our contact form to get a quote.',
};

// Define the schema for the form
const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  phone: z.string().optional(),
  projectType: z.enum(['Web', 'App', 'CMS', 'Maintenance', 'Hosting']),
  budget: z.string().min(1, { message: "Please select a budget range." }),
  message: z.string().min(30, { message: "Message must be at least 30 characters." }),
});

type FormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
    projectType?: string[];
    budget?: string[];
    message?: string[];
  }
}

// Server action to handle form submission
async function submitContactForm(prevState: FormState, formData: FormData): Promise<FormState> {
  "use server"

  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    projectType: formData.get('projectType'),
    budget: formData.get('budget'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed. Please check your input.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Simulate saving to a database and sending an email
  console.log('Form data submitted:', validatedFields.data);
  // In a real app, you would use a service like Resend here.
  // e.g., await resend.emails.send({...});

  return { message: 'Thank you for your message! We will get back to you shortly.' };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Submitting...' : 'Send Message'}
    </Button>
  );
}


export default function ContactPage() {
  const initialState: FormState = { message: "", errors: {} };
  const [state, dispatch] = useFormState(submitContactForm, initialState);

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Contact Us</CardTitle>
          <CardDescription>Have a project in mind? Fill out the form below and we'll get back to you.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={dispatch} className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="John Doe" required />
              {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name}</p>}
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="john@example.com" required />
              {state.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email}</p>}
            </div>
            <div>
              <Label htmlFor="phone">Phone (Optional)</Label>
              <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 123-4567" />
            </div>
            <div>
              <Label htmlFor="projectType">Project Type</Label>
              <Select name="projectType" required>
                <SelectTrigger id="projectType">
                  <SelectValue placeholder="Select a project type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Web">Web Development</SelectItem>
                  <SelectItem value="App">App Development</SelectItem>
                  <SelectItem value="CMS">Custom CMS</SelectItem>
                  <SelectItem value="Maintenance">Website Maintenance</SelectItem>
                  <SelectItem value="Hosting">Hosting & Domain</SelectItem>
                </SelectContent>
              </Select>
              {state.errors?.projectType && <p className="text-sm font-medium text-destructive">{state.errors.projectType}</p>}
            </div>
            <div>
              <Label htmlFor="budget">Budget</Label>
              <Select name="budget" required>
                <SelectTrigger id="budget">
                  <SelectValue placeholder="Select your budget range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="<5k">&lt; $5,000</SelectItem>
                  <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                  <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                  <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                  <SelectItem value=">50k">$50,000+</SelectItem>
                </SelectContent>
              </Select>
               {state.errors?.budget && <p className="text-sm font-medium text-destructive">{state.errors.budget}</p>}
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" placeholder="Tell us about your project..." required />
              {state.errors?.message && <p className="text-sm font-medium text-destructive">{state.errors.message}</p>}
            </div>
            <SubmitButton />
            {state.message && <p className="text-sm font-medium text-green-600 dark:text-green-500 mt-4 text-center">{state.message}</p>}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
