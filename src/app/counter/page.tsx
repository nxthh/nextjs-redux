import { createRouteMetadata } from "@/app/metadata";
import CounterComponent from '@/components/counter/CounterComponent';

export const metadata = createRouteMetadata({
  title: "Counter Demo",
  description: "Try the Redux counter demo and see state updates in action.",
  path: "/counter",
});

export default function CounterPage() {
  return (
    <div>
      <CounterComponent />
    </div>
  );
}
