import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';
import { business } from '@/lib/business';

// Approved legal text. Do not edit without a review.
export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'What information Cornerstone General Contractors collects, how we use and protect it, and the choices you have.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="pt-44 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-teal-700 font-semibold tracking-wider uppercase mb-3">Legal</p>
          <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">Privacy Policy</h1>
          <p className="text-navy-600 max-w-2xl mx-auto text-lg">
            This policy explains what information Cornerstone General Contractors collects, how we use it, and the
            choices you have.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 md:p-10 space-y-8 text-navy-700 leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-navy-900 mb-3">Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as your name, phone number, email address,
              property address, and details about your project when you request a quote, contact us, or opt in to our
              text messaging program. We may also collect basic technical information, such as the pages you visit,
              when you use our website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-900 mb-3">How We Use Your Information</h2>
            <p>
              We use the information you provide to respond to your requests, prepare estimates, schedule and perform
              work, communicate with you about your project, and improve our services. If you opt in to text
              messaging, we use your mobile information to send and respond to your messages.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-900 mb-3">How We Share Your Information</h2>
            <p>
              We will not sell, rent, or share your mobile information with third parties or affiliates for marketing
              or promotional purposes. We may share information with vendors who help us operate our business and
              deliver messages, such as platform providers and phone companies, strictly so they can perform those
              services for us. We may also disclose information to satisfy legal, regulatory, or governmental
              requests, to avoid liability, or to protect our rights or property.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-900 mb-3">Text Messaging</h2>
            <p>
              Consent to receive text messages is not a condition of purchasing any goods or services. Message and
              data rates may apply, and message frequency varies. You can opt out at any time by replying STOP, and
              you can reply HELP for assistance. For full details, please review our{' '}
              <Link href="/sms-terms" className="text-teal-700 font-semibold hover:text-teal-800 underline">
                SMS Terms &amp; Privacy
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-900 mb-3">Data Security</h2>
            <p>
              We take reasonable measures to protect the information you provide against loss, misuse, and
              unauthorized access. No method of transmission or storage is completely secure, so we cannot guarantee
              absolute security.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-900 mb-3">Your Choices</h2>
            <p>
              You may request that we update or remove your information, and you may opt out of text messages at any
              time. To make a request, contact us using the details below.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-900 mb-3">Contact Us</h2>
            <p>
              If you have questions about this policy, contact Cornerstone General Contractors by phone at
              314-916-6337 or by email at{' '}
              <a href={`mailto:${business.email}`} className="text-teal-700 font-semibold hover:text-teal-800 underline" >{business.email}</a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
