import React from 'react';

const PrivacyPolicyPage = () => {
  return (
    <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen">
      <div className="container mx-auto py-12 px-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-4 text-center">プライバシーポリシー</h1>
        <p className="text-center text-gray-500 mb-8">最終更新日: 2025年10月10日</p>
        
        <div className="prose dark:prose-invert lg:prose-lg mx-auto">
          <section>
            <h2>1. 収集する情報</h2>
            <p>
              当サービスでは、ユーザーの位置情報、投稿内容、デバイス情報（IPアドレスなど）を収集します。これらはサービス提供のためにのみ使用されます。
            </p>
          </section>

          <section>
            <h2>2. 情報の使用</h2>
            <p>
              収集した情報は、サービスの改善、ユーザー体験の向上、カスタマイズされたコンテンツの提供に使用します。第三者への共有は、法的要請がある場合を除き行いません。
            </p>
          </section>

          <section>
            <h2>3. 情報の保護</h2>
            <p>
              適切なセキュリティ対策を講じ、情報の漏洩を防ぎます。
            </p>
          </section>
          
          <section>
            <h2>4. ユーザーの権利</h2>
            <p>
              ユーザーは、情報の削除やアクセスをリクエストできます。
            </p>
          </section>

          <section>
            <h2>5. 変更</h2>
            <p>
              本ポリシーは変更される場合があります。変更時はサービス内で通知します。
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;