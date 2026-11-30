import type { Metadata } from "next";
import { EnquiryForm } from "@/components/health/EnquiryForm";
import { PRACTICE } from "@/data/health";

export const metadata: Metadata = { title: "Book or enquire" };

export default function HealthBook() {
  return (
    <>
      <section className="h4-page-head">
        <div className="h4-wrap">
          <p className="h4-kicker">Bookings &amp; enquiries</p>
          <h1 className="h4-h1 h4-h1-sm">Talk to Anele</h1>
          <p className="h4-lede">
            Ask about a one-on-one physiotherapy assessment, membership or anything in the library. Online booking is
            on its way; for now this enquiry form is a preview.
          </p>
        </div>
      </section>
      <section className="h4-section h4-section-tight">
        <div className="h4-wrap h4-book">
          <EnquiryForm />
          <aside className="h4-book-aside">
            <h2 className="h4-h3">Before you book</h2>
            <ul className="h4-points">
              <li>Enquiries are general and not a medical consultation.</li>
              <li>For a new or worsening injury, get a personal assessment before starting any programme.</li>
              <li>In an emergency, contact emergency services immediately.</li>
            </ul>
            <p className="h4-aside-reg">
              {PRACTICE.line}
              <br />
              Reg. No. {PRACTICE.regNo}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
