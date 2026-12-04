import { SiteHeader } from "@/features/agency/components/site-header";

export default function LoadingService() {
  return (
    <div className="detail-page service-page">
      <SiteHeader />
      <main className="section-pad">
        <div className="container" role="status">
          {/* Not an h1: this shell ships in the static HTML beside the page's own h1. */}
          <p className="display-heading">Our expertise.</p>
          <p>Loading service details...</p>
        </div>
      </main>
    </div>
  );
}
