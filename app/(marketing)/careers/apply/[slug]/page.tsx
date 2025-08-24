"use client"

import { useFormState, useFormStatus } from 'react-dom';
import { z } from 'zod';
import { notFound } from 'next/navigation';
import { mockJobs } from '@/lib/mock-data';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ["application/pdf"];

const applyFormSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email(),
  phone: z.string().optional(),
  portfolioUrl: z.string().url().optional().or(z.literal('')),
  cv: z.instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (file) => ACCEPTED_FILE_TYPES.includes(file.type),
      "Only .pdf files are accepted."
    ),
});

type FormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
    portfolioUrl?: string[];
    cv?: string[];
  }
}

// Server action to handle form submission
async function submitApplicationForm(prevState: FormState, formData: FormData): Promise<FormState> {
  "use server"

  const validatedFields = applyFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    portfolioUrl: formData.get('portfolioUrl'),
    cv: formData.get('cv'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed. Please check your input.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // In a real app, you would upload the file to cloud storage (e.g., S3, Vercel Blob)
  // and save the form data and file URL to a database.
  console.log('Application submitted for job:', formData.get('jobTitle'));
  console.log('Applicant data:', validatedFields.data);
  console.log('CV file name:', validatedFields.data.cv.name);

  return { message: 'Your application has been submitted successfully! We will be in touch.' };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Submitting Application...' : 'Submit Application'}
    </Button>
  );
}

export default function JobApplyPage({ params }: { params: { slug: string } }) {
  const job = mockJobs.find((j) => j.slug === params.slug);
  const initialState: FormState = { message: "", errors: {} };
  const [state, dispatch] = useFormState(submitApplicationForm, initialState);

  if (!job) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Apply for {job.title}</CardTitle>
          <CardDescription>Fill out the form below to submit your application.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={dispatch} className="space-y-4">
            <input type="hidden" name="jobTitle" value={job.title} />
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" required />
              {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name}</p>}
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
              {state.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email}</p>}
            </div>
            <div>
              <Label htmlFor="phone">Phone (Optional)</Label>
              <Input id="phone" name="phone" type="tel" />
            </div>
            <div>
              <Label htmlFor="portfolioUrl">Portfolio/GitHub/LinkedIn URL</Label>
              <Input id="portfolioUrl" name="portfolioUrl" type="url" />
              {state.errors?.portfolioUrl && <p className="text-sm font-medium text-destructive">{state.errors.portfolioUrl}</p>}
            </div>
            <div>
              <Label htmlFor="cv">CV / Resume (PDF, max 5MB)</Label>
              <Input id="cv" name="cv" type="file" required accept=".pdf" />
              {state.errors?.cv && <p className="text-sm font-medium text-destructive">{state.errors.cv}</p>}
            </div>
            <SubmitButton />
            {state.message && !state.errors && <p className="text-sm font-medium text-green-600 dark:text-green-500 mt-4 text-center">{state.message}</p>}
            {state.message && state.errors && <p className="text-sm font-medium text-destructive mt-4 text-center">{state.message}</p>}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
