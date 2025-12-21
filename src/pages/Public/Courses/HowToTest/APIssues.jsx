import CourseContent from "@hero/CourseContent";

export default function APIssues() {
  return (
    <>
      <CourseContent
        colorClass="head-color"
        heading="API Issues"
        id="api-overview"
      ></CourseContent>
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-Steps.png`}
        imageAlt="API request/response overview"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="API Issues — How to Capture and Report"
        headingLevel="h3"
        id="api-overview"
      >
        <section>
          <p>
            When an issue involves API calls or backend interactions, capture
            <strong> both the request and the response</strong> to pinpoint root
            cause and speed up triage. Add short annotations so reviewers can
            see the exact mismatch or failure at a glance.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> endpoint, method, headers, params/body.
            </li>
            <li>
              <strong>Response:</strong> status code, headers, payload, timing.
            </li>
            <li>
              <strong>Context:</strong> environment (Dev/QA/UAT/Prod), user
              role, timestamps.
            </li>
            <li>
              <strong>DevTools:</strong> Console/Network tabs (filters, selected
              row), correlation/request IDs.
            </li>
            <li>
              <strong>Expectation:</strong> brief “Expected vs. Actual” note to
              frame the issue.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 2) Evidence pattern (general) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-Dev.png`}
        imagePosition="right"
        colorClass="lite-blue-r"
        imageAlt="API request/response in devtools"
        heading="What Evidence to Include"
        headingLevel="h3"
        id="api-evidence"
      >
        <section aria-labelledby="api-evidence">
          <ul>
            <li>
              <strong>Screenshot: API Request</strong> (Postman/Swagger/DevTools
              Network) — show method, URL, headers, and body. Example body:{" "}
              <code>{`{ "product": "laptop" }`}</code> to{" "}
              <code>/search-products</code>.
            </li>
            <li>
              <strong>Screenshot: API Response</strong> — status, payload, and
              timing. Annotate the exact incorrect field(s).
            </li>
            <li>
              <strong>Timing/Perf</strong> — response time (e.g.,{" "}
              <code>5,023 ms</code>), waterfall if relevant.
            </li>
            <li>
              <strong>Environment & user</strong> — e.g.,{" "}
              <em>Prod, role=Customer</em>, user id/email, and timestamps
              (UTC/local).
            </li>
            <li>
              <strong>Expected vs. Actual</strong> — one or two lines
              summarizing what should happen vs. what happened.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 3) Missing or incorrect data */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-Pay.png`}
        imageAlt="API payload with missing fields"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Missing or Incorrect Data in API Response"
        headingLevel="h3"
        id="api-incorrect-data"
      >
        <section>
          <p>
            <strong>Scenario:</strong> User searches for a product, but fields
            like
            <code>price</code> or <code>availability</code> are
            missing/incorrect on the frontend.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> <code>POST /search-products</code> with
              body
              <code>{`{ "product": "laptop" }`}</code>.
            </li>
            <li>
              <strong>Response:</strong> Product name/description OK, but{" "}
              <code>"price": null</code> or
              <code>"availability": ""</code>.
            </li>
            <li>
              <strong>Annotation:</strong> Highlight missing fields in JSON.
            </li>
            <li>
              <strong>Expected:</strong> Valid <code>price</code> and{" "}
              <code>availability</code> per contract.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 4) Contract mismatch */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-Contract.png`}
        imageAlt="Contract mismatch example"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Contract Mismatch Between Frontend & Backend"
        headingLevel="h3"
        id="api-contract-mismatch"
      >
        <section>
          <p>
            <strong>Scenario:</strong> Frontend expects{" "}
            <code>product_image</code> but backend sends <code>image_url</code>.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> <code>GET /fetch-product-details</code>
            </li>
            <li>
              <strong>Response:</strong>
              <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>
                {`{
  "product_name": "Laptop",
  "image_url": "http://example.com/laptop.jpg"
}`}
              </pre>
            </li>
            <li>
              <strong>Annotation:</strong> Call out exact field mismatch and
              propose alignment/update mapping.
            </li>
            <li>
              <strong>Expected:</strong> Field names match the agreed API schema
              (or adapter maps correctly).
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 5) Endpoint not found (404) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-404.png`}
        imageAlt="404 endpoint not found"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Endpoint Not Found (404)"
        headingLevel="h3"
        id="api-404"
      >
        <section>
          <p>
            <strong>Scenario:</strong> Feature calls an endpoint that doesn’t
            exist.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> <code>GET /nonexistent-endpoint</code>
            </li>
            <li>
              <strong>Response:</strong> <code>404 Not Found</code> — “Endpoint
              does not exist”.
            </li>
            <li>
              <strong>Annotation:</strong> Confirm whether the frontend URL is
              wrong or backend route is missing.
            </li>
            <li>
              <strong>Expected:</strong> Correct endpoint (or 301/410 if
              formally deprecated).
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 6) Incorrect HTTP method (405) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-405.png`}
        imageAlt="HTTP method mismatch"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Incorrect HTTP Method (405)"
        headingLevel="h3"
        id="api-405"
      >
        <section>
          <p>
            <strong>Scenario:</strong> Frontend uses the wrong method.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> <code>GET /submit-feedback</code>{" "}
              (should be <code>POST</code>).
            </li>
            <li>
              <strong>Response:</strong> <code>405 Method Not Allowed</code> —
              “Use POST instead of GET”.
            </li>
            <li>
              <strong>Annotation:</strong> Suggest correcting the method to
              match API requirements.
            </li>
            <li>
              <strong>Expected:</strong> <code>POST /submit-feedback</code> with
              validated body.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 7) Validation errors (400) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-400.png`}
        imageAlt="Validation errors"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Validation Errors (400 Bad Request)"
        headingLevel="h3"
        id="api-400"
      >
        <section>
          <p>
            <strong>Scenario:</strong> API rejects missing/invalid inputs.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> <code>POST /create-account</code> with
              <code>{`{ "username": "", "password": "short" }`}</code>
            </li>
            <li>
              <strong>Response:</strong> <code>400 Bad Request</code>
              <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>
                {`{
  "errors": [
    { "field": "username", "message": "This field is required." },
    { "field": "password", "message": "Password must be at least 8 characters." }
  ]
}`}
              </pre>
            </li>
            <li>
              <strong>Annotation:</strong> Highlight field‑level messages for
              quick fixes.
            </li>
            <li>
              <strong>Expected:</strong> Server accepts valid inputs; rejects
              invalid with clear messages.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 8) Unexpected error codes (401/403) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-403.png`}
        imageAlt="Auth/permission issues"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Unexpected Error Codes (401/403)"
        headingLevel="h3"
        id="api-authz"
      >
        <section>
          <p>
            <strong>Scenario:</strong> API returns 401/403 instead of 200 for an
            allowed action.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> <code>DELETE /remove-cart-item</code>
            </li>
            <li>
              <strong>Response:</strong> <code>403 Forbidden</code> — “User does
              not have permission…”
            </li>
            <li>
              <strong>Annotation:</strong> Point out missing headers (e.g.,
              Authorization) or role mismatch.
            </li>
            <li>
              <strong>Expected:</strong> Correct auth token/role grants access;
              otherwise consistent error.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 9) Slow responses / performance */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-Slow.png`}
        imageAlt="Slow API response"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Slow Response Times"
        headingLevel="h3"
        id="api-performance"
      >
        <section>
          <p>
            <strong>Scenario:</strong> Calls are slow, delaying UI.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> <code>GET /fetch-user-data</code>
            </li>
            <li>
              <strong>Response:</strong> <em>Timing</em> shows{" "}
              <code>5,023 ms</code>. Include DevTools waterfall if helpful.
            </li>
            <li>
              <strong>Annotation:</strong> Identify long tasks/large payloads or
              server latency.
            </li>
            <li>
              <strong>Expected:</strong> Meet SLA/acceptable response times
              (e.g., &lt; 500 ms).
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 10) Rate limiting (429) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Api-429.png`}
        imageAlt="429 rate limiting"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="API Rate Limiting (429)"
        headingLevel="h3"
        id="api-429"
      >
        <section>
          <p>
            <strong>Scenario:</strong> Rapid calls exceed limits.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> Rapid <code>POST /add-to-cart</code>
            </li>
            <li>
              <strong>Response:</strong> <code>429 Too Many Requests</code> —
              “Rate limit exceeded. Please wait 30 seconds.”
            </li>
            <li>
              <strong>Evidence:</strong> Include <code>Retry-After</code>,{" "}
              <code>X-RateLimit-Limit</code>, <code>X-RateLimit-Remaining</code>{" "}
              headers.
            </li>
            <li>
              <strong>Expected:</strong> UI/backoff logic aligns with server
              limits.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 11) Dependency/downstream issues (502/503) */}
      <CourseContent
       
        colorClass="lite-blue-r"
        heading="Dependency / Downstream Service Issues"
        headingLevel="h3"
        id="api-5xx-dependency"
      >
        <section>
          <p>
            <strong>Scenario:</strong> Third‑party dependency is down.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> <code>GET /weather-info</code>
            </li>
            <li>
              <strong>Response:</strong> <code>502 Bad Gateway</code> or{" "}
              <code>503 Service Unavailable</code> — “Downstream service not
              available.”
            </li>
            <li>
              <strong>Extra:</strong> Screenshot of the provider status page
              confirming incident.
            </li>
            <li>
              <strong>Expected:</strong> Graceful fallback and user‑facing
              message; retries/backoff as designed.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 12) Data integrity / persistence */}
      <CourseContent
       
        colorClass="lite-blue-r"
        heading="Data Integrity / Persistence Issues"
        headingLevel="h3"
        id="api-data-integrity"
      >
        <section>
          <p>
            <strong>Scenario:</strong> API returns 200 but change doesn’t
            persist.
          </p>
          <ul>
            <li>
              <strong>Request:</strong> <code>PUT /update-user-profile</code>{" "}
              with
              <code>{`{ "phone": "1234567890" }`}</code>
            </li>
            <li>
              <strong>Response:</strong> <code>200 OK</code>, but subsequent
              fetch shows old value.
            </li>
            <li>
              <strong>Extra:</strong> DB query evidence or backend logs (if
              available).
            </li>
            <li>
              <strong>Expected:</strong> Updated value visible on refetch and
              consistent across services.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 13) “API connection issues” (folded into evidence and scenarios) */}
      <CourseContent
       
        colorClass="lite-blue-r"
        heading="Annotation Tips (Make It Obvious)"
        headingLevel="h3"
        id="api-annotation-tips"
      >
        <section>
          <ul>
            <li>
              <strong>Use consistent shapes/colors</strong> (e.g., red box =
              problem, blue box = reference).
            </li>
            <li>
              <strong>Call out the exact rows/fields</strong> — select the
              failing request in Network, expand the JSON node, and highlight
              keys.
            </li>
            <li>
              <strong>Include correlation/request IDs</strong> when available;
              they help backend trace logs quickly.
            </li>
            <li>
              <strong>Pair with Expected vs. Actual</strong> in one or two lines
              so anyone can understand the “why”.
            </li>
          </ul>
        </section>
      </CourseContent>

      <CourseContent
        colorClass="lite-blue-r"
        heading="Recomended Issue Title Paths (API)"
        id="api-title-examples"
      >
        <section>
          <ul>
            <li>
              <strong>Contract:</strong> Prod: /products — Response uses{" "}
              <code>image_url</code> but UI expects <code>product_image</code>
            </li>
            <li>
              <strong>Data:</strong> Search API — <code>price</code> returns{" "}
              <code>null</code> for “laptop” category
            </li>
            <li>
              <strong>Method:</strong> Feedback — 405 Method Not Allowed (GET
              used; API requires POST)
            </li>
            <li>
              <strong>Auth:</strong> Remove Cart Item — 403 Forbidden for
              role=Customer (missing scope)
            </li>
            <li>
              <strong>Perf:</strong> /fetch-user-data — Response time 5s
              (exceeds SLA)
            </li>
            <li>
              <strong>Rate Limit:</strong> Add to Cart — 429 Too Many Requests;{" "}
              <code>Retry-After: 30</code>
            </li>
            <li>
              <strong>Dependency:</strong> Weather Info — 503 Downstream service
              unavailable (provider incident)
            </li>
            <li>
              <strong>Integrity:</strong> Update Profile — 200 OK but value not
              persisted on refetch
            </li>
            <li>
              <strong>Routing:</strong> GET /nonexistent-endpoint — 404 Not
              Found (incorrect path)
            </li>
          </ul>
        </section>
      </CourseContent>
    </>
  );
}
