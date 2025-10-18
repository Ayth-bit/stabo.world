import React from 'react';

const TermsPage = () => {
  return (
    <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen">
      <div className="container mx-auto py-12 px-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-4 text-center">利用規約</h1>
        <p className="text-center text-gray-500 mb-8">最終更新日: 2025年10月10日</p>
        
        <div className="prose dark:prose-invert lg:prose-lg mx-auto">
          <section>
            <h2>1. サービス概要</h2>
            <p>
              Stabo.world は位置情報ベースの匿名掲示板サービスです。ユーザーは位置情報を共有し、投稿できます。
            </p>
          </section>

          <section>
            <h2>2. 利用条件</h2>
            <ul>
              <li>13歳以上であること。</li>
              <li>不適切なコンテンツ（ヘイトスピーチ、違法行為など）の投稿を禁止します。</li>
              <li>アカウントは本人のみ使用。</li>
            </ul>
          </section>

          <section>
            <h2>3. 責任の制限</h2>
            <p>
              当社は、ユーザー生成コンテンツの責任を負いません。サービスは「現状有姿」で提供され、損害に対する責任を負いません。
            </p>
          </section>
          
          <section>
            <h2>4. 終了と変更</h2>
            <p>
              当社はサービスをいつでも変更・終了できます。違反時はアカウントを停止します。
            </p>
          </section>

          <section>
            <h2>5. 準拠法</h2>
            <p>
              本規約は日本法に準拠します。
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;