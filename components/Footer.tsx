"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';


const Footer: React.FC = () => {
  // ★ ブランド名を管理するためのstateを追加
  const [brandName, setBrandName] = useState('Stabo');

  useEffect(() => {
    // ブラウザ側でホスト名を取得
    const hostname = window.location.hostname;
    
    // ホスト名に応じてブランド名を変更
    if (hostname === 'neal.stabo.world') {
      setBrandName('NeaL');
    } else {
      setBrandName('Stabo');
    }
  }, []); // コンポーネント表示時に一度だけ実行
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
        {/* ★ Stabo. の部分を動的なブランド名に変更 */}
        <p className="text-sm text-gray-500">© 2024 {brandName}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;