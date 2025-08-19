import blog from '@/data/blog.json';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-brand py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1>Resources</h1>
            <p className="mt-4 text-lg text-muted">
              Insights, guides, and best practices to help you grow your advisory practice with EmergentOS.
            </p>
          </div>
        </div>
      </div>
      
      {/* Blog Posts */}
      <Section>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {(blog as any[]).map((post) => {
            // Format date
            const date = new Date(post.date);
            const formattedDate = new Intl.DateTimeFormat('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }).format(date);
            
            return (
              <div key={post.slug} className="rounded-2xl border bg-white p-6 shadow-soft-lg transition hover:shadow-soft-xl">
                <div className="mb-3 flex flex-wrap gap-2">
                  {post.tags.slice(0, 2).map((tag: string) => (
                    <span key={tag} className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold">{post.title}</h3>
                <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs text-muted">
                    {formattedDate} · {post.author}
                  </div>
                  <Button 
                    href={`/resources/${post.slug}`} 
                    variant="ghost"
                    icon={<ArrowRight className="h-4 w-4" />}
                    iconPosition="right"
                    className="text-sm"
                  >
                    Read
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
      
      {/* Newsletter Section */}
      <Section className="bg-bgsoft">
        <div className="mx-auto max-w-3xl rounded-2xl border bg-white p-8 shadow-soft-lg">
          <div className="text-center">
            <h2>Subscribe to our newsletter</h2>
            <p className="mt-2 text-muted">
              Get the latest insights and updates delivered straight to your inbox.
            </p>
            <form className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-xl border px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                required
              />
              <Button type="submit">Subscribe</Button>
            </form>
            <p className="mt-3 text-xs text-muted">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}