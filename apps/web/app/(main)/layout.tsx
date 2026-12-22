import { Footer } from '@/components/sections/footer';
import { Navbar } from '@/components/sections/navbar';

export default function GuestLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-bg flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="bg-bg flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
