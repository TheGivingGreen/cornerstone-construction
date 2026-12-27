import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';
import { MessageSquare, ShieldCheck } from 'lucide-react';

// Approved legal text. Do not edit without a review.
export const metadata = pageMetadata({
  title: 'SMS Terms & Privacy',
  description:
    'Terms and mobile privacy policy for the Cornerstone General Contractors text messaging program, including how to opt out.',
  path: '/sms-terms',
});

const carriers = [
  'AT&T',
  'Verizon Wireless',
  'Sprint',
  'T-Mobile',
  'U.S. Cellular',
  'Boost Mobile',
  'MetroPCS',
  'Virgin Mobile',
  'Alaska Communications Systems (ACS)',
  'Appalachian Wireless (EKN)',
  'Bluegrass Cellular',
  'Cellular One of East Central, IL (ECIT)',
  'Cellular One of Northeast Pennsylvania',
  'Cricket',
  'Coral Wireless (Mobi PCS)',
  'COX',
  'Cross',
  'Element Mobile (Flat Wireless)',
  'Epic Touch (Elkhart Telephone)',
  'GCI',
  'Golden State',
  'Hawkeye (Chat Mobility)',
  'Hawkeye (NW Missouri)',
  'Illinois Valley Cellular',
  'Inland Cellular',
  'iWireless (Iowa Wireless)',
  'Keystone Wireless (Immix Wireless/PC Man)',
  'Mosaic (Consolidated or CTC Telecom)',
  'Nex-Tech Wireless',
  'NTelos',
  'Panhandle Communications',
  'Pioneer',
  'Plateau (Texas RSA 3 Ltd)',
  'Revol',
  'RINA',
  'Simmetry (TMP Corporation)',
  'Thumb Cellular',
  'Union Wireless',
  'United Wireless',
  'Viaero Wireless',
  'West Central (WCC or 5 Star Wireless)',
];

export default function SmsTermsPage() {
  return (
    <div className="pt-44 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-teal-700 font-semibold tracking-wider uppercase mb-3">Legal</p>
          <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">SMS Terms &amp; Privacy</h1>
          <p className="text-navy-600 max-w-2xl mx-auto text-lg">
            These terms govern the Cornerstone General Contractors text messaging program. By opting in to receive
            text messages from us, you agree to the terms below.
          </p>
        </div>

        {/* SMS Terms & Conditions */}
        <section className="bg-white rounded-xl shadow-lg p-8 md:p-10 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 bg-teal-400 rounded-lg flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6 text-navy-900" />
            </div>
            <h2 className="text-2xl font-bold text-navy-900">SMS Terms &amp; Conditions</h2>
          </div>

          <div className="space-y-5 text-navy-700 leading-relaxed">
            <p>
              Cornerstone General Contractors sends text message updates and responses to construction customers
              about pricing and products offered at cornerstone.construction. Mobile information will not be shared
              with third parties or affiliates for marketing or promotional purposes.
            </p>
            <p>
              Consent to receive text messages is not a condition of purchasing any goods or services from Cornerstone
              General Contractors.
            </p>
            <p>
              When you opt in to the service, we may send you a message to confirm your signup. Message and data rates
              may apply. Message frequency varies. Text HELP for help. Text STOP to cancel.
            </p>

            <div>
              <h3 className="font-semibold text-navy-900 mb-2">Canceling the service (STOP)</h3>
              <p>
                You can cancel the SMS service at any time. Just text STOP to 314-916-6337. After you send the message
                STOP to us, we will reply to confirm that you have been unsubscribed. After this, you will no longer
                receive messages from us. If you want to join again, just sign up as you did the first time and we
                will start sending you messages again.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-navy-900 mb-2">Getting help (HELP)</h3>
              <p>
                If at any time you forget what keywords are supported, just text HELP to 314-916-6337. After you send
                the message HELP to us, we will respond with instructions on how to use our service and how to
                unsubscribe.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-navy-900 mb-2">Participating carriers</h3>
              <p className="mb-3">The following carriers participate in this program:</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-navy-600 list-disc pl-5">
                {carriers.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="mt-4 font-medium text-navy-800">
                Carriers are not liable for delayed or undelivered messages.
              </p>
            </div>

            <p>
              If you have any questions regarding privacy, please read our{' '}
              <Link href="/privacy" className="text-teal-700 font-semibold hover:text-teal-800 underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>

        {/* SMS Privacy Policy */}
        <section className="bg-white rounded-xl shadow-lg p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 bg-navy-800 rounded-lg flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-teal-400" />
            </div>
            <h2 className="text-2xl font-bold text-navy-900">SMS Privacy Policy</h2>
          </div>

          <div className="space-y-5 text-navy-700 leading-relaxed">
            <p>
              We respect your privacy. We use the information you provide to send and respond to your mobile messages.
              This includes sharing it with platform providers, phone companies, and other vendors who help us deliver
              messages. We will not share mobile information with third parties for marketing. Text messaging
              originator opt in data and consent are exempt from this.
            </p>
            <p>
              We may disclose information to satisfy legal, regulatory, or governmental requests, to avoid liability,
              or to protect our rights or property. This policy applies to your use of the Text Message Service and
              does not modify our general{' '}
              <Link href="/privacy" className="text-teal-700 font-semibold hover:text-teal-800 underline">
                Privacy Policy
              </Link>
              , which may govern our relationship with you in other contexts.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
