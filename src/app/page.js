import Balance from "@/components/Balance";
import Spending from "@/components/Spending";
import Image from "next/image";

export default function Home() {
  return (
      <main className="flex items-center justify-center max-w-[1440px] m-auto h-screen">
        <section className="max-w-[600px] w-screen">
          <Balance />
          <Spending />
        </section>
      </main>
  );
}
