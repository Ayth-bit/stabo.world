"use client"; // ★ クライアントコンポーネントとして動作させるために追加

import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  // 表示するブランド名を管理するためのstate
  const [brandName, setBrandName] = useState('Stabo'); 

  useEffect(() => {
    // ページの読み込みが完了した後にブラウザ側で実行
    const hostname = window.location.hostname;
    
    // ホスト名が 'nial.stabo.world' の場合はブランド名を 'NiaL' に変更
    if (hostname === 'nial.stabo.world') {
      setBrandName('NiaL');
    } 
    // それ以外の場合は 'Stabo' のまま（デフォルト）
    else {
      setBrandName('Stabo');
    }
    // [] を指定することで、この処理はコンポーネントが最初に表示されたときに一度だけ実行されます
  }, []); 

  return (
    <header className="fixed top-0 left-0 w-full bg-transparent text-white p-4 z-10">
      <div className="container mx-auto flex justify-between items-center">
        {/* stateの値を表示するように変更 */}
        <div className="text-4xl font-yuji-syuku">{brandName}</div>
        <nav>
          {/* <a href="#" className="mx-2">Features</a>
          <a href="#" className="mx-2">Docs</a>
          <a href="#" className="mx-2">Support</a> */}
        </nav>
      </div>
    </header>
  );
};

export default Header;