import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import CourseSnippet from "@components/Course/CourseSnippet";

function Payments() {
    return (
        <>
            <CourseContent
                colorClass="lite-blue-r"
                id="payments-toolkit-intro"
            >
                <p>
                    Checkout interfaces routinely display optimistic confirmation banners while payment intents fail silently, webhooks drop, or edge-case BIN lengths truncate input fields. Auditing payment flows requires deterministic sandbox instruments that trigger approvals, decline codes, and 3D Secure challenges on demand.
                </p>
                <p>
                    Each card network section below groups approved numbers, failure triggers, and standard expiration, CVC, and postal values with individual one-click copy buttons.
                </p>
            </CourseContent>

            <Callout
                type="warning"
                title="Sandbox Environment Guardrail"
                colorClass="amber"
                id="payments-sandbox-callout"
            >
                Submit these instruments strictly against <strong>test/sandbox API keys</strong> (e.g., <code>pk_test_...</code> / <code>sk_test_...</code>). Never execute test card numbers against live production merchant gateways.
            </Callout>

            {/* =========================================================
          1. VISA
         ========================================================= */}
            <Heading

                heading="Visa Sandbox Cards" id="payments-visa" />

            <CourseSnippet
                heading="Visa — Approved & Standard Checkout Inputs"
                commentExplanation="Luhn-valid Visa credit and debit numbers for standard authorization, auto-formatting input masks, and saved-wallet flows."
                id="snippet-visa-approved"
                snippets={[
                    { label: "Visa Credit (Approved)", value: "4242424242424242" },
                    { label: "Visa Debit (Approved)", value: "4000056655665556" },
                    { label: "Expiry Date", value: "12/28" },
                    { label: "CVC", value: "123" },
                    { label: "Billing ZIP", value: "10001" },
                ]}
            />

            <CourseSnippet
                heading="Visa — Declined, Error & 3DS2 Triggers"
                commentExplanation="Gateway exception cards (Stripe-compatible) to verify decline messaging, cart preservation, and 3D Secure 2 challenge handling."
                id="snippet-visa-declined"
                snippets={[
                    { label: "Declined (Do Not Honor)", value: "4000000000000002" },
                    { label: "Insufficient Funds", value: "4000000000009995" },
                    { label: "Expired Card", value: "4000000000000069" },
                    { label: "Incorrect CVC", value: "4000000000000127" },
                    { label: "Processing / Gateway Error", value: "4000000000000119" },
                    { label: "3DS2 Challenge Required", value: "4000002760003184" },
                    { label: "3DS2 Auth Failed", value: "4000000000003226" },
                ]}
            />

            {/* =========================================================
          2. MASTERCARD
         ========================================================= */}
            <Heading heading="Mastercard Sandbox Cards" id="payments-mastercard" />

            <CourseSnippet
                heading="Mastercard — Approved, 2-Series BIN & Declined"
                commentExplanation="Standard 5-series and modern 2-series (2221–2720) Mastercard BIN numbers plus decline simulation."
                id="snippet-mastercard-all"
                snippets={[
                    { label: "Mastercard Credit (Approved)", value: "5555555555554444" },
                    { label: "Mastercard 2-Series BIN", value: "2223003122003222" },
                    { label: "Mastercard Debit (Approved)", value: "5200828282828210" },
                    { label: "Mastercard Declined", value: "5105105105105100" },
                    { label: "Expiry Date", value: "12/28" },
                    { label: "CVC", value: "123" },
                    { label: "Billing ZIP", value: "60601" },
                ]}
            />

            {/* =========================================================
          3. AMERICAN EXPRESS
         ========================================================= */}
            <Heading heading="American Express Sandbox Cards" id="payments-amex" />

            <CourseSnippet
                heading="American Express — 15-Digit PAN & 4-Digit CID"
                commentExplanation="Exposes hardcoded 16-digit card length checks and 3-digit CVC validation limits across checkout forms."
                id="snippet-amex-all"
                snippets={[
                    { label: "Amex (Approved)", value: "378282246310005" },
                    { label: "Amex Alternate (Approved)", value: "371449635398431" },
                    { label: "Amex Declined", value: "370000000000002" },
                    { label: "Expiry Date", value: "12/28" },
                    { label: "4-Digit CID", value: "1234" },
                    { label: "Billing ZIP", value: "10001" },
                ]}
            />

            {/* =========================================================
          4. DISCOVER, JCB & UNIONPAY
         ========================================================= */}
            <Heading heading="Discover, JCB & UnionPay Sandbox Cards" id="payments-other-networks" />

            <CourseSnippet
                heading="Secondary & International Card Networks"
                commentExplanation="Verifies secondary US network acceptance and cross-border BIN detection."
                id="snippet-other-networks"
                snippets={[
                    { label: "Discover (Approved)", value: "6011111111111117" },
                    { label: "Discover Alternate", value: "6011000990139424" },
                    { label: "JCB (Approved)", value: "3530111333300000" },
                    { label: "UnionPay (Approved)", value: "6200000000000005" },
                    { label: "Expiry Date", value: "12/28" },
                    { label: "CVC", value: "123" },
                    { label: "Billing ZIP", value: "28202" },
                ]}
            />

            {/* =========================================================
          5. ACH & SEPA BANK SANDBOX DATA
         ========================================================= */}
            <Heading heading="US ACH & SEPA IBAN Sandbox Identifiers" id="payments-bank-ach" />

            <CourseSnippet
                heading="Direct Debit & Bank Transfer Test Identifiers"
                commentExplanation="Sandbox routing, account, and IBAN strings for non-card checkout and B2B invoice settlement flows."
                id="snippet-ach-iban"
                snippets={[
                    { label: "US ACH Routing Number", value: "110000000" },
                    { label: "US ACH Account (Approved)", value: "000123456789" },
                    { label: "US ACH Account (Insufficient Funds)", value: "000111111116" },
                    { label: "SEPA Test IBAN (Germany)", value: "DE89370400440532013000" },
                    { label: "SEPA Test IBAN (UK)", value: "GB82WEST12345698765432" },
                ]}
            />

        </>
    );
}

export default memo(Payments);