import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white p-4 mt-8">
      <div className="container mx-auto text-center">
        <div className="mb-2">
          <Link href="/terms" className="mx-4 text-sm text-gray-400 hover:text-white hover:underline">
            利用規約
          </Link>
          <Link href="/privacy" className="mx-4 text-sm text-gray-400 hover:text-white hover:underline">
            プライバシーポリシー
          </Link>
        </div>
        <p className="text-sm text-gray-500">© 2024 Stabo. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;