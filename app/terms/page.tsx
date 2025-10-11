import React from 'react';

const TermsPage = () => {
  return (
    <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen">
      <div className="container mx-auto py-12 px-6 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">利用規約</h1>
        
        <div className="prose dark:prose-invert lg:prose-lg mx-auto">
          <section>
            <h2>第1条（適用）</h2>
            <p>
              本規約は、本サービスの提供条件及び本サービスの利用に関する利用者との間の権利義務関係を定めることを目的とし、利用者と当社との間の本サービスの利用に関わる一切の関係に適用されます。
            </p>
          </section>

          <section>
            <h2>第2条（定義）</h2>
            <p>
              本規約において使用する以下の用語は、各々以下に定める意味を有するものとします。
              (1)「サービス利用契約」とは、本規約を契約条件として当社と利用者の間で締結される、本サービスの利用契約を意味します。
              (2)「知的財産権」とは、著作権、特許権、実用新案権、意匠権、商標権その他の知的財産権を意味します。
            </p>
          </section>

          <section>
            <h2>第3条（登録）</h2>
            <p>
              本サービスの利用を希望する者は、本規約を遵守することに同意し、かつ当社の定める一定の情報を当社の定める方法で当社に提供することにより、当社に対し、本サービスの利用の登録を申請することができます。
            </p>
          </section>
          
          <p>（この先は後ほど追記します）</p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;