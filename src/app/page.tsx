import Home from "@/src/app/home/page";
import Loading from "@/src/app/loading";

export default function page() {
  return (
      <>
          <Home />
          <Loading minMs={500} />

      </>
  );
}
