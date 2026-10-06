import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function RbacEndpointGating() {
    const rbacColumns = [
        {
            title: "UI Hiding (Cosmetic Protection)",
            colorClass: "red-c",
            content: (
                <>
                    <p>
                        <strong>The Implementation:</strong> Wrapping buttons in conditional checks:{" "}
                        <code>{"{user.role === 'admin' && <DeleteButton />}"}</code>.
                    </p>
                              <p><strong>The Failure:</strong> A Standard User simply opens DevTools, unhides the button, or fires the underlying API request via cURL.</p>
                    <p><strong>Security Level:</strong> Zero. Hiding a link in HTML does not prevent execution.</p>
                </>
            ),
        },
        {
            title: "Endpoint Authorization (True RBAC Enforcement)",
            colorClass: "green-c",
            content: (
                <>
                    <p><strong>The Implementation:</strong> Backend middleware parses the session token, verifies the user&apos;s role, and evaluates route permissions.</p>
                    <p><strong>The Behavior:</strong> If a Standard User sends `DELETE /api/users/123`, the API immediately returns `HTTP 403 Forbidden`.</p>
                    <p><strong>Security Level:</strong> Complete. The system defends itself regardless of the client.</p>
                </>
            ),
        },
    ];

    return (
        <>
            <CourseContent
                heading="Role-Based Access Control (RBAC) Gating at the Endpoint Level"
                headingLevel="h2"
                colorClass="lite-blue-r"
                id="rbac-endpoint-gating"
                imageSrc="images/why/chimera.png"
                imagePosition="right"
                imageAlt="Role-Based Access Control verified at the backend API endpoint level"
            >
                <p>
                    One of the most dangerous illusions in software testing is equating a hidden button with a secure system. If a standard employee logs in and does not see the &quot;Admin Settings&quot; link in the navbar, a superficial check marks RBAC as &quot;Passed.&quot;
                </p>
                <p>
                    That is cosmetic checking. True security testing asks: <em>What happens if the employee navigates directly to `/admin`? What happens if they send an HTTP POST directly to the admin endpoint using Postman or cURL?</em>
                </p>
                <p>
                    A Product Owner in Test tests authorization at the network seam. Every protected capability must enforce least privilege on the server. If an unprivileged user can execute an administrative action simply by bypassing the frontend UI, the application has an Insecure Direct Object Reference (IDOR) or missing authorization guard.
                </p>
            </CourseContent>

            <Columns columns={rbacColumns} />

            <Callout variant="tip">
                <strong>The Direct-Link Audit:</strong> Whenever you test a multi-role application, copy the deep URL of an Admin-only page (e.g., <code>/settings/billing</code> or <code>/admin/users</code>). Log out, log back in as a Standard Viewer, and paste that URL into the address bar. The system must block access with a 403 Forbidden response or redirect cleanly—never display the protected screen.
            </Callout>

            <PrsnUttar
                heading="Real Talk: Auditing RBAC"
                id="prsn-rbac-gating"
                qaPairs={[
                    {
                        question: "What is the difference between 401 Unauthorized and 403 Forbidden?",
                        answer:
                            "401 Unauthorized means: 'I do not know who you are; please log in.' 403 Forbidden means: 'I know exactly who you are, but you do not have permission to access this resource.' Auditing RBAC requires looking for 403s on restricted resources.",
                    },
                    {
                        question: "How do I test role elevation while a user is actively logged in?",
                        answer:
                            "Log in as an Admin in Browser A. In your database or backend tool, downgrade that user to 'Viewer'. Return to Browser A and click an administrative action. A secure system immediately rejects the action with a 403 or revokes the session—it must not allow the user to continue using stale Admin rights.",
                    },
                ]}
            />
        </>
    );
}

export default memo(RbacEndpointGating);