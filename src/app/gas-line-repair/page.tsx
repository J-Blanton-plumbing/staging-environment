import { GeneralServiceRoute, generalServiceMetadata } from '@/components/service-pages-v3/ServicePageRoute';

// SSR: the phone and the Google rating are live values.
export const dynamic = 'force-dynamic';

export const metadata = generalServiceMetadata('/gas-line-repair');

export default function Page() {
  return <GeneralServiceRoute path="/gas-line-repair" />;
}
