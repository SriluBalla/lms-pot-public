import TicketSimple from "@/components/LMS/TicketSimple";
import TicketTemplate from "@/components/LMS/TicketTemplate";
import CourseContent from "@/components/Course/CourseContent";

export default function EmailNotification() {
  return (
    <>
      <CourseContent colorClass="red">
        <TicketSimple
          title="Trim: Issue: Name"
          steps={[
            "Add item to cart",
            "Go to Checkout",
            "Fill all required Shipping fields",
          ]}
          actual="Continue button remains disabled."
          expectedMode="suggested"
          expected="Continue should enable within 2s after all required fields are valid."
          reporter="Srilu"
          assignee="TBD"
          severity="high"
          status="Open"
          environment="stage"
          images={[
            {
              alt: "Disabled Continue state",
              src: "/images/checkout-disabled.png",
            },
            {
              alt: "Valid fields screenshot",
              src: "/images/checkout-fields.png",
            },
          ]}
          notes="Reproduces on a clean profile and an existing saved address."
        />
      </CourseContent>

      <TicketSimple
        title="Checkout: Continue stays disabled after Shipping"
        steps={[
          "Add item to cart",
          "Go to Checkout",
          "Fill all required Shipping fields",
        ]}
        actual="Continue button remains disabled."
        expectedMode="suggested"
        expected="Continue should enable within 2s after all required fields are valid."
        reporter="Srilu"
        assignee="TBD"
        createdAtUtc="2025-09-09T14:10:00Z"
        severity="high"
        status="Open"
        environment="stage"
        device="Desktop"
        browser="Chrome 139"
        system="macOS 14.6"
        images={[
          {
            alt: "Disabled Continue state",
            src: "/images/checkout-disabled.png",
          },
          {
            alt: "Valid fields screenshot",
            src: "/images/checkout-fields.png",
          },
        ]}
        notes="Reproduces on a clean profile and an existing saved address."
      />

      <TicketTemplate
        issueId="ISSUE-1042"
        title="Checkout: tax not applied for NC"
        status="in_progress"
        priority="high"
        severity="high"
        labels={["checkout", "tax", "regression"]}
        component="Checkout/Tax"
        version="2.14.3"
        build="a1b2c3d"
        reporter="Srilu"
        assignee="Dev Lead – Alex"
        environment="Production"
        device="MacBook Pro"
        os="macOS 13.6"
        browser="Chrome 127"
        network="Wi‑Fi"
        locale="en-US"
        preconditions="User logged in; cart contains taxable item."
        frequency="always"
        steps={[
          "Add taxable item to cart",
          "Proceed to checkout",
          "Enter NC address 28277",
          "Review order summary",
        ]}
        expected="Tax should be calculated for NC."
        actual="Tax line is missing; total equals subtotal."
        images={[
          {
            alt: "Expected - Order summary no tax",
            src: `${
              import.meta.env.BASE_URL
            }images/lms/defect-report/SS-Email1.png`,
          },
          {
            alt: "Actual - Order summary has tax",
            src: `${
              import.meta.env.BASE_URL
            }images/lms/defect-report/SS-Email2.png`,
          },
        ]}
        links={[{ label: "Tax rules spec", href: "/docs/tax-rules" }]}
      />
      <TicketTemplate
        title="Password reset: placeholder in subject"
        subtype="email"
        environment="Prod"
        from="no-reply@example.com"
        to="user@example.com"
        subject="[UserName], reset your password"
        snippet="Hello [UserName], click here..."
        expected="Subject should show recipient first name."
        actual="Subject shows placeholder [UserName]."
        triggerDescription="User clicked 'Forgot Password'"
        triggerTimeUtc="2025-08-13T18:42:10Z"
        receiveTimeUtc="2025-08-13T18:42:12Z"
        headers={{
          "Message-ID": "<abc@provider>",
          Date: "Wed, 13 Aug 2025 18:42:12 +0000",
        }}
        images={[
          {
            alt: "Inbox subject with placeholder",
            src: `${
              import.meta.env.BASE_URL
            }images/lms/defect-report/SS-Email3.png`,
          },
        ]}
      />
    </>
  );
}
