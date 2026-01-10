import ButtonNav from "@components/Button/ButtonNav";
import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import "@styles/main.css";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  return (
    <Layout title="Register" description="Create your account page 1">
      <div className="body__outline">
        <HeroHeading
          heading="Welcome to OTP Sign In / Sign Up"
          colorClass="green"
          description={
            <>
              Welcome to the new login experience! You can now sign up or sign
              in instantly using a secure email link. No passwords to remember,
              and your session stays active until you sign out.
              <br />
              <ButtonNav
                id="signup-signin"
                label="Accept and Continue"
                to="/signup-signin"
              />
            </>
          }
        />
        <HeroHeading
          colorClass=""
          description={
            <>
              <p>
                {" "}
                🤝{" "}
                <strong>
                  We’ll be asking for the following information to get to know
                  you better and support you effectively throughout your
                  journey.
                </strong>
              </p>
              <p>
                Each detail helps us personalize your experience, recognize your
                accomplishments, and understand how best to guide your growth
                within the Product Owner in Test™ community.
              </p>
            </>
          }
        />
        <HeroHeading
          colorClass="yellow"
          heading="📛 First & Last Name"
          description={
            <>
              {" "}
              <em>
                We ask for your full name so that we can personalize your
                certification documents.{" "}
              </em>
              This name will appear exactly as you enter it on any certificates
              you earn through the Product Owner in Test™ platform. Please make
              sure it reflects your legal or preferred professional name — it’s
              what will show up when you share your accomplishments with
              employers, peers, or on LinkedIn.
            </>
          }
        />

        <HeroHeading
          colorClass="orange"
          heading="📝 Prefered Name"
          description={
            <>
              <em>
                This is the name you'd like us to use when addressing you on the
                platform.{" "}
              </em>{" "}
              It could be a shortened version of your name, a nickname, or any
              name you feel most comfortable being called. We’ll use this name
              in communications, dashboards, and anywhere we greet or refer to
              you personally — because names matter, and we want to get yours
              right.
            </>
          }
        />
        <HeroHeading
          colorClass="blue"
          heading="🌐 Email"
          description={
            <>
              <p>
                {" "}
                <em>Use a personal email you have long-term access to.</em> This
                will be your primary login credential and the only way to
                recover your account if needed. We won’t use your email for
                marketing or notifications —{" "}
                <b>you won’t get reminder emails or updates </b> from us.
              </p>
              <p>
                Your learning journey is self-driven. We encourage you to
                bookmark the site and check in regularly to stay on track. Think
                of this platform as a commitment you make to yourself — we’re
                just here to support your momentum when you’re ready.
              </p>
            </>
          }
        />
        <HeroHeading
          colorClass="red"
          heading="🔐 Password"
          description={
            <>
              <em>
                Minimum 8 chars, Maximum 50 chars with uppercase, lowercase,
                number, special char
              </em>
            </>
          }
        />
        <HeroHeading
          colorClass="green"
          heading="🌎 Country of Residence"
          description={
            <>
              {" "}
              We ask for your country of residence to help us understand your
              time zone and provide a more relevant experience when needed.
            </>
          }
        />
        <HeroHeading
          colorClass="lite-blue"
          heading="📸 A profile image"
          description={
            <>
              <em>
                Add a photo of yourself so we can identify you and personalize
                your experience. This isn’t about looks — it’s about identity,
                presence, and recognition. A clear, professional photo is
                perfect.{" "}
              </em>
              Your profile image helps us (and eventually the community) put a
              face to your name. It brings a human touch to your presence on the
              platform — whether you're earning certifications, participating in
              discussions, or showing up in leaderboards or alumni pages.
            </>
          }
        />
        <HeroHeading
          colorClass="navy"
          heading="⏳ Years of IT experience"
          description={
            <>
              <p>
                <em>
                  Tell us how long you’ve worked in software development, QA, or
                  related fields.
                </em>{" "}
                This helps us better understand your level of expertise so we
                can tailor guidance, challenges, and certification pathways
                accordingly. Whether you’re just starting out or bring decades
                of experience, knowing your background allows us to meet you
                where you are and support your growth more effectively.
              </p>
            </>
          }
        />
        <HeroHeading
          colorClass="purple"
          heading="📝 A short self-introduction"
          description={
            <>
              <p>
                <em>Share anything you'd like us to know about you.</em>This is
                your space to tell us, in your own words, who you are. You might
                mention your current role, what brought you to this platform,
                your goals, passions, or anything that helps us understand you
                better.
              </p>
              <p>
                It doesn’t have to be formal — just real. We're here to support
                your learning, and knowing a bit about your journey helps us do
                that meaningfully.
              </p>
            </>
          }
        />
        <HeroHeading
          colorClass="red"
          heading="📅 Birth Day and Month"
          description={
            <>
              <em>
                We ask for your birth day and month so we can celebrate you!
              </em>
              Just like we honor achievements, we also want to recognize you as
              a person. Sharing your birthday (no year needed) allows us to show
              a little appreciation on your special day — a simple gesture to
              say you're valued here.
            </>
          }
        />
        <HeroHeading
          colorClass="yellow"
          heading="🔗 LinkedIn or GitHub or a Blog"
          description={
            <>
              <em>
                Share a link to your professional profile or portfolio — if you
                have one
              </em>
              Whether it’s your LinkedIn, GitHub, blog, or portfolio site, this
              optional field helps us get a deeper sense of your work,
              background, and interests. It’s especially helpful if you’re
              pursuing certifications, mentorship, or recognition within the
              platform. No pressure to share — but if you do, it allows us to
              better appreciate your unique experience and contributions.
            </>
          }
        />
      </div>
    </Layout>
  );
};

export default Register;
