import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
export default function Page() {
  return (
    <main className='flex min-h-screen w-full flex-col bg-gray-50 px-4 py-6'>
      <div className='flex items-center mb-6'>
        <Link href='/profile' className='mr-4'><ArrowLeft /></Link>
        <h1 className='text-xl font-bold'>Section Route Working</h1>
      </div>
      <p>This page will hold your data.</p>
    </main>
  );
}
