import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Users, Briefcase, ListTodo } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-gray-900 dark:text-gray-50">
                Streamline Your Workflow with <span className="text-primary">CollabFlow</span>
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300">
                The ultimate project management tool to help your team collaborate, manage tasks, and achieve goals faster.
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <Button asChild size="lg" className="font-semibold text-lg py-6 px-8">
                  <Link href="/dashboard">Get Started for Free</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="font-semibold text-lg py-6 px-8">
                  <Link href="#">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Key Features</div>
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Everything You Need to Succeed</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                CollabFlow provides a comprehensive suite of tools to manage your projects from start to finish.
              </p>
            </div>
            <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
              <FeatureCard
                icon={<Briefcase className="w-8 h-8 text-primary" />}
                title="Project Management"
                description="Create and manage projects with ease. Keep everything organized with task lists and clear timelines."
              />
              <FeatureCard
                icon={<ListTodo className="w-8 h-8 text-primary" />}
                title="Task Tracking"
                description="Assign tasks, set due dates, and monitor progress with statuses like To Do, In Progress, and Done."
              />
              <FeatureCard
                icon={<Users className="w-8 h-8 text-primary" />}
                title="Team Collaboration"
                description="Invite team members, assign roles, and communicate effectively with threaded comments on tasks."
              />
            </div>
          </div>
        </section>

        <section className="w-full py-20 md:py-32 bg-primary text-primary-foreground">
          <div className="container mx-auto grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-headline font-bold tracking-tighter md:text-4xl/tight">
                Ready to Boost Your Team's Productivity?
              </h2>
              <p className="max-w-[600px] mx-auto text-primary-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Sign up now and experience a new level of project management.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
               <Button asChild size="lg" variant="secondary" className="font-semibold text-lg py-6 px-8 w-full">
                  <Link href="/dashboard">Start Your Free Trial</Link>
                </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto py-6 px-4 md:px-6 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-muted-foreground">&copy; 2024 CollabFlow. All rights reserved.</p>
          <nav className="flex gap-4 sm:gap-6 mt-4 md:mt-0">
            <Link href="#" className="text-sm hover:underline underline-offset-4" prefetch={false}>
              Terms of Service
            </Link>
            <Link href="#" className="text-sm hover:underline underline-offset-4" prefetch={false}>
              Privacy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string; }) {
  return (
    <div className="grid gap-1 p-6 rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        {icon}
        <h3 className="text-xl font-bold font-headline">{title}</h3>
      </div>
      <p className="text-muted-foreground mt-2">{description}</p>
    </div>
  );
}