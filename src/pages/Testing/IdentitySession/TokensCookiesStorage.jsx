import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function TokensCookiesStorage() {
  const storageColumns = [
    {
      title: "Insecure Session Storage (Client Leaks)",
      colorClass: "red-c",
      content: (
        <ul>
          <li><strong>LocalStorage:</strong> Tokens (`access_token`, `jwt`) stored in LocalStorage are directly accessible via JavaScript (`window.localStorage`).</li>
          <li><strong>XSS Attack Surface:</strong> Any third-party widget, tag manager, or injected script can read the auth token instantly.</li>
          <li><strong>Missing Cookie Flags:</strong> Cookies missing `HttpOnly` or `Secure` can be intercepted across plain HTTP or sniffed via `document.cookie`.</li>
          <li><strong>Persistent Leftovers:</strong> Logging out clears the Redux state, but leaves the cached user profile or bearer token sitting on disk.</li>
        </ul>
      ),
    },
    {
      title: "Hardened Identity Enforcement (POT Standard)",
      colorClass: "green-c",
      content: (
        <ul>
          <li><strong>HttpOnly Cookies:</strong> Primary session identifiers (`JSESSIONID`, `sid`, `auth_token`) are strictly inaccessible to client JavaScript.</li>
          <li><strong>Secure & SameSite:</strong> Cookies marked `Secure` transmit only over HTTPS; `SameSite=Lax` or `Strict` prevents Cross-Site Request Forgery.</li>
          <li><strong>Server-Side Revocation:</strong> Logout triggers an explicit endpoint handshake that burns the session record in Redis or the database.</li>
          <li><strong>Clean-Slate Destruction:</strong> Every cookie and memory store is wiped cleanly upon sign-out.</li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <CourseContent
        heading="Tokens, Cookies & Storage: Where Sessions Actually Live"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="tokens-cookies-storage"
        imageSrc="images/why/redGreen.png"
        imagePosition="right"
        imageAlt="Inspecting session cookies, local storage, and auth token headers"
      >
        <p>
          Testing authentication does not mean typing a username and password into a form, watching the dashboard appear, and declaring victory. That only tests whether the front door opens when given a key.
        </p>
        <p>
          The critical question for a Product Owner in Test is: <em>Where did that key go? How is it transmitted, how long does it live, and does the lock actually change when you walk away?</em>
        </p>
        <p>
          Web applications track identity using three primary mechanisms: HTTP-only cookies, browser storage (LocalStorage/SessionStorage), and Bearer tokens passed via request headers. Verifying authentication requires opening DevTools, inspecting the Application and Storage tabs, auditing cookie security flags, and confirming that sensitive tokens are not leaking into client-side memory.
        </p>
      </CourseContent>

      <Columns columns={storageColumns} />

      <Callout variant="danger">
        <strong>The "HttpOnly" Test:</strong> Open your browser console while logged in and run <code>document.cookie</code>. If your primary session token or authorization token prints in plain text, you have found an architectural security defect. Session cookies must be protected by the <code>HttpOnly</code> attribute to prevent Cross-Site Scripting (XSS) token theft.
      </Callout>

      <PrsnUttar
        heading="Real Talk: Tokens & Storage"
        id="prsn-tokens-storage"
        qaPairs={[
          {
            question: "Why do some teams store JWT tokens in LocalStorage if it is considered insecure?",
            answer:
              "Frontend developers often choose LocalStorage because it is simple to read and write without configuring backend cookie headers, CORS domains, or reverse proxy flags. However, anything stored in LocalStorage is accessible to any script executing on the domain, creating a major vulnerability if an XSS flaw exists.",
          },
          {
            question: "What is the difference between an active session and a valid token?",
            answer:
              "A token is a mathematically signed string that remains valid until its expiration timestamp. A session is a server-tracked state. If an application uses stateless JWTs without a server-side revocation blacklist, a logged-out user's stolen token will continue to grant API access until it naturally expires.",
          },
        ]}
      />
    </>
  );
}

export default memo(TokensCookiesStorage);