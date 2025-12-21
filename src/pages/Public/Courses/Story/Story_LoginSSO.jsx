import { memo } from "react";
import CourseContent from "@hero/CourseContent";

function StoryLoginSSO() {
  return (
    <>
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/Login-Fail.png`}
        imagePosition="right"
        imageAlt="Login validation example with SSO dependency"
        colorClass="red"
        heading="Story: The Case of the 'Works Fine' Login"
        id="story-login-fail"
      >
        <p>
          A tester at a large financial services company validated a login fix.
          The original issue was that users couldn’t log in with special
          characters in their password.
        </p>

        <p>
          During retest, the tester tried one account, logged in successfully,
          and marked the ticket <strong>Fixed</strong>. Their notes said only:{" "}
          <em>“Login works fine now.”</em>
        </p>

        <p>
          A week later, in production:
          <ul>
            <li>Users with special characters could log in.</li>
            <li>But SSO (Single Sign-On) integrations broke.</li>
            <li>
              Dozens of partner companies were locked out of their accounts.
            </li>
          </ul>
        </p>

        <p>
          When leadership asked, “Who validated this fix?” the tester’s name was
          on the ticket. With no evidence attached, the assumption was:{" "}
          <em>QA didn’t test thoroughly enough.</em>
        </p>

        <p>
          The truth? The tester had checked the original issue, but hadn’t
          documented:
          <ul>
            <li>The environment tested.</li>
            <li>The account data used.</li>
            <li>
              That SSO and related features were <em>not</em> retested.
            </li>
          </ul>
        </p>

        <p>
          If they had documented:
          <ul>
            <li>
              <em>
                “Retested with one account (username + password, special
                character). Works in QA.”
              </em>
            </li>
            <li>
              <em>“SSO not validated — assumed out of scope.”</em>
            </li>
          </ul>
          …then the blame would have shifted. Instead of scapegoating QA,
          leadership would have seen a <strong>gap in test scope</strong> that
          required clarification between Dev, Product, and QA.
        </p>

        <p>
          <strong>Lesson:</strong> Without evidence, the tester’s “signature”
          was weak. With proper notes, their signature could have become their
          shield.
        </p>
      </CourseContent>
    </>
  );
}

export default memo(StoryLoginSSO);
