import React from "react";

const FAQ = () => {
  return (
    <div className="mb-16">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold mb-4">Frequently Asked Question (FAQ)</h1>
        <p className="w-2/3 mx-auto text-gray-600">
          Enhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce pain, and strengthen your body
          with ease!
        </p>
      </div>

      <div>
        <div className="collapse collapse-arrow bg-base-100 border border-base-300 hover:bg-[#067A8730] mb-3">
          <input type="radio" name="my-accordion-2" defaultChecked />
          <div className="collapse-title font-semibold ">
            How does this posture corrector work?
          </div>
          <div className="collapse-content text-sm">
            A posture corrector works by providing support and gentle alignment
            to your shoulders, back, and spine, encouraging you to maintain
            proper posture throughout the day. Here’s how it typically
            functions: A posture corrector works by providing support and gentle
            alignment to your shoulders.
          </div>
        </div>
        <div className="collapse collapse-arrow bg-base-100 border border-base-300 hover:bg-[#067A8730] mb-3">
          <input type="radio" name="my-accordion-2" />
          <div className="collapse-title font-semibold">
            I forgot my password. What should I do?
          </div>
          <div className="collapse-content text-sm">
            Click on "Forgot Password" on the login page and follow the
            instructions sent to your email.
          </div>
        </div>
        <div className="collapse collapse-arrow bg-base-100 border border-base-300 hover:bg-[#067A8730] mb-3">
          <input type="radio" name="my-accordion-2" />
          <div className="collapse-title font-semibold">
            How do I update my profile information?
          </div>
          <div className="collapse-content text-sm">
            Go to "My Account" settings and select "Edit Profile" to make
            changes.
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
