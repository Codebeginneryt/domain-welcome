import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/site/ComingSoon";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Namami Medical Agency — Coming Soon" },
      {
        name: "description",
        content:
          "Namami Medical Agency, Palwal — our new website is coming soon. Call +91 870 843 8281 or email namamimedical2021@gmail.com.",
      },
      { property: "og:title", content: "Namami Medical Agency — Coming Soon" },
      {
        property: "og:description",
        content: "Always Deliver More Than Expectations. Visit us in Ekta Nagar, Palwal, Haryana.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return <ComingSoon />;
}
