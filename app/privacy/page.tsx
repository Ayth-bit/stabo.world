import React from 'react';

const PrivacyPolicyPage = () => {
  return (
    <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen">
      <div className="container mx-auto py-12 px-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">プライバシーポリシー</h1>
        
        <div className="prose dark:prose-invert lg:prose-lg mx-auto">
          <section>
            <h2>1. 個人情報の取得</h2>
            <p>
              当社は、適法かつ公正な手段によって、個人情報を取得します。利用者が本サービスを利用する際に、氏名、メールアドレス、その他の個人情報を提供いただくことがあります。
            </p>
          </section>

          <section>
            <h2>2. 個人情報の利用目的</h2>
            <p>
              当社が個人情報を収集・利用する目的は、以下のとおりです。
            </p>
            <ul>
              <li>本サービスの提供・運営のため</li>
              <li>利用者からのお問い合わせに回答するため（本人確認を行うことを含む）</li>
              <li>メンテナンス、重要なお知らせなど必要に応じたご連絡のため</li>
              <li>上記の利用目的に付随する目的</li>
            </ul>
          </section>

          <section>
            <h2>3. 個人情報の第三者提供</h2>
            <p>
              当社は、次に掲げる場合を除いて、あらかじめユーザーの同意を得ることなく、第三者に個人情報を提供することはありません。ただし、個人情報保護法その他の法令で認められる場合を除きます。
            </p>
          </section>
          
          <p>（この先は後ほど追記します）</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;